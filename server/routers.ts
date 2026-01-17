import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as surveyDb from "./surveyDb";
import * as ecmdJourneyDb from "./ecmdJourneyDb";
import { TRPCError } from "@trpc/server";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Survey system
  survey: router({
    // Check if current user is authorized to access survey
    checkAuthorization: protectedProcedure.query(async ({ ctx }) => {
      if (!ctx.user.email) {
        return { authorized: false, reason: "No email found" };
      }
      
      const authorized = await surveyDb.isTeacherAuthorized(ctx.user.email);
      return { authorized, email: ctx.user.email };
    }),
    
    // Get current user's survey (draft or submitted)
    getMySurvey: protectedProcedure.query(async ({ ctx }) => {
      if (!ctx.user.email) {
        throw new TRPCError({ code: "UNAUTHORIZED", message: "No email found" });
      }
      
      const authorized = await surveyDb.isTeacherAuthorized(ctx.user.email);
      if (!authorized) {
        throw new TRPCError({ code: "FORBIDDEN", message: "Not authorized to access survey" });
      }
      
      return surveyDb.getUserSurvey(ctx.user.id);
    }),
    
    // Save or update survey (can be draft or submitted)
    saveSurvey: protectedProcedure
      .input(z.object({
        subjects: z.array(z.string()).optional(),
        teachingYears: z.string().optional(),
        hasAiTraining: z.string().optional(),
        ecmdStage: z.enum(["E", "C", "M", "D"]).optional(),
        ecmdEngageChecks: z.array(z.string()).optional(),
        ecmdCreateChecks: z.array(z.string()).optional(),
        ecmdManageChecks: z.array(z.string()).optional(),
        ecmdDesignChecks: z.array(z.string()).optional(),
        status: z.enum(["draft", "submitted"]).optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user.email) {
          throw new TRPCError({ code: "UNAUTHORIZED", message: "No email found" });
        }
        
        const authorized = await surveyDb.isTeacherAuthorized(ctx.user.email);
        if (!authorized) {
          throw new TRPCError({ code: "FORBIDDEN", message: "Not authorized to access survey" });
        }
        
        const surveyId = await surveyDb.createOrUpdateSurvey(
          ctx.user.id,
          ctx.user.email,
          ctx.user.name || null,
          input
        );
        
        return { success: true, surveyId };
      }),
    
    // Save tool usage
    saveToolUsage: protectedProcedure
      .input(z.object({
        surveyId: z.number(),
        eclassPiaUsed: z.string().optional(),
        eclassPiaFeatures: z.array(z.string()).optional(),
        eclassPiaFrequency: z.string().optional(),
        toolsUsed: z.array(z.string()).optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user.email) {
          throw new TRPCError({ code: "UNAUTHORIZED", message: "No email found" });
        }
        
        const authorized = await surveyDb.isTeacherAuthorized(ctx.user.email);
        if (!authorized) {
          throw new TRPCError({ code: "FORBIDDEN", message: "Not authorized" });
        }
        
        await surveyDb.saveSurveyToolUsage(input.surveyId, input);
        return { success: true };
      }),
    
    // Save scenarios
    saveScenarios: protectedProcedure
      .input(z.object({
        surveyId: z.number(),
        scenarios: z.array(z.string()).optional(),
        successCase: z.string().optional(),
        impacts: z.array(z.string()).optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user.email) {
          throw new TRPCError({ code: "UNAUTHORIZED", message: "No email found" });
        }
        
        const authorized = await surveyDb.isTeacherAuthorized(ctx.user.email);
        if (!authorized) {
          throw new TRPCError({ code: "FORBIDDEN", message: "Not authorized" });
        }
        
        await surveyDb.saveSurveyScenarios(input.surveyId, input);
        return { success: true };
      }),
    
    // Save challenges
    saveChallenges: protectedProcedure
      .input(z.object({
        surveyId: z.number(),
        challenges: z.array(z.string()).optional(),
        supportNeeded: z.array(z.string()).optional(),
        suggestions: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user.email) {
          throw new TRPCError({ code: "UNAUTHORIZED", message: "No email found" });
        }
        
        const authorized = await surveyDb.isTeacherAuthorized(ctx.user.email);
        if (!authorized) {
          throw new TRPCError({ code: "FORBIDDEN", message: "Not authorized" });
        }
        
        await surveyDb.saveSurveyChallenges(input.surveyId, input);
        return { success: true };
      }),
    
    // Save digital literacy
    saveDigitalLiteracy: protectedProcedure
      .input(z.object({
        surveyId: z.number(),
        topicsCovered: z.array(z.string()).optional(),
        studentNeeds: z.array(z.string()).optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user.email) {
          throw new TRPCError({ code: "UNAUTHORIZED", message: "No email found" });
        }
        
        const authorized = await surveyDb.isTeacherAuthorized(ctx.user.email);
        if (!authorized) {
          throw new TRPCError({ code: "FORBIDDEN", message: "Not authorized" });
        }
        
        await surveyDb.saveSurveyDigitalLiteracy(input.surveyId, input);
        return { success: true };
      }),
    
    // Admin: Get all surveys and statistics
    getAllSurveys: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user.role !== "admin") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Admin only" });
      }
      
      return surveyDb.getAllSurveys();
    }),
    
    // Admin: Get survey statistics
    getStats: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user.role !== "admin") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Admin only" });
      }
      
      return surveyDb.getSurveyStats();
    }),
    
    // Admin: Get all authorized teachers
    getAuthorizedTeachers: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user.role !== "admin") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Admin only" });
      }
      
      return surveyDb.getAllAuthorizedTeachers();
    }),
    
    // Admin: Add authorized teacher
    addAuthorizedTeacher: protectedProcedure
      .input(z.object({
        email: z.string().email(),
        name: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") {
          throw new TRPCError({ code: "FORBIDDEN", message: "Admin only" });
        }
        
        await surveyDb.addAuthorizedTeacher({
          email: input.email,
          name: input.name || null,
          addedBy: ctx.user.id,
        });
        
        return { success: true };
      }),
    
    // Admin: Remove authorized teacher
    removeAuthorizedTeacher: protectedProcedure
      .input(z.object({
        email: z.string().email(),
      }))
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") {
          throw new TRPCError({ code: "FORBIDDEN", message: "Admin only" });
        }
        
        await surveyDb.removeAuthorizedTeacher(input.email);
        return { success: true };
      }),
    
    // Admin: Batch add authorized teachers
    batchAddTeachers: protectedProcedure
      .input(z.object({
        emails: z.array(z.string().email()),
      }))
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") {
          throw new TRPCError({ code: "FORBIDDEN", message: "Admin only" });
        }
        
        await surveyDb.batchAddAuthorizedTeachers(input.emails, ctx.user.id);
        return { success: true, count: input.emails.length };
      }),
  }),

  // ECMD Journey Recording System
  ecmdJourney: router({
    // Get user's ECMD profile and statistics
    getMyProfile: protectedProcedure.query(async ({ ctx }) => {
      const profile = await ecmdJourneyDb.getOrCreateUserEcmdProfile(ctx.user.id);
      const progress = await ecmdJourneyDb.getUserEcmdProgress(ctx.user.id);
      
      return {
        profile,
        progress,
      };
    }),

    // Create a new journey record
    createRecord: protectedProcedure
      .input(z.object({
        stage: z.enum(["engage", "create", "manage", "design"]),
        level: z.enum(["basic", "proficient", "advanced"]),
        title: z.string().min(1).max(200),
        aiTools: z.string().min(1),
        scenario: z.string().min(1).max(100),
        description: z.string().min(50),
        prompt: z.string().optional(),
        reflection: z.string().min(30),
        challenges: z.string().optional(),
        solutions: z.string().optional(),
        improvements: z.string().optional(),
        attachments: z.string().optional(), // JSON array
        visibility: z.enum(["private", "school", "public"]).default("private"),
      }))
      .mutation(async ({ ctx, input }) => {
        const record = await ecmdJourneyDb.createJourneyRecord({
          userId: ctx.user.id,
          ...input,
        });
        
        return { success: true, record };
      }),

    // Get all my records
    getMyRecords: protectedProcedure.query(async ({ ctx }) => {
      return ecmdJourneyDb.getUserJourneyRecords(ctx.user.id);
    }),

    // Get records for a specific ECMD cell
    getCellRecords: protectedProcedure
      .input(z.object({
        stage: z.enum(["engage", "create", "manage", "design"]),
        level: z.enum(["basic", "proficient", "advanced"]),
      }))
      .query(async ({ ctx, input }) => {
        return ecmdJourneyDb.getCellJourneyRecords(
          ctx.user.id,
          input.stage,
          input.level
        );
      }),

    // Get a single record by ID
    getRecordById: protectedProcedure
      .input(z.object({
        recordId: z.number(),
      }))
      .query(async ({ ctx, input }) => {
        const record = await ecmdJourneyDb.getJourneyRecordById(input.recordId);
        if (!record) {
          throw new TRPCError({ code: "NOT_FOUND", message: "Record not found" });
        }
        
        // Check if user has permission to view
        if (record.userId !== ctx.user.id && record.visibility === "private") {
          throw new TRPCError({ code: "FORBIDDEN", message: "No permission to view this record" });
        }
        
        return record;
      }),

    // Update a record
    updateRecord: protectedProcedure
      .input(z.object({
        recordId: z.number(),
        stage: z.enum(["engage", "create", "manage", "design"]).optional(),
        level: z.enum(["basic", "proficient", "advanced"]).optional(),
        title: z.string().min(1).max(200).optional(),
        aiTools: z.string().optional(),
        scenario: z.string().max(100).optional(),
        description: z.string().min(50).optional(),
        prompt: z.string().optional(),
        reflection: z.string().min(30).optional(),
        challenges: z.string().optional(),
        solutions: z.string().optional(),
        improvements: z.string().optional(),
        attachments: z.string().optional(),
        visibility: z.enum(["private", "school", "public"]).optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const { recordId, ...updates } = input;
        await ecmdJourneyDb.updateJourneyRecord(recordId, ctx.user.id, updates);
        return { success: true };
      }),

    // Delete a record
    deleteRecord: protectedProcedure
      .input(z.object({
        recordId: z.number(),
      }))
      .mutation(async ({ ctx, input }) => {
        await ecmdJourneyDb.deleteJourneyRecord(input.recordId, ctx.user.id);
        return { success: true };
      }),

    // Get community records (public and school-visible)
    getCommunityRecords: protectedProcedure
      .input(z.object({
        limit: z.number().min(1).max(50).default(20),
        offset: z.number().min(0).default(0),
        stage: z.enum(["engage", "create", "manage", "design"]).optional(),
        level: z.enum(["basic", "proficient", "advanced"]).optional(),
      }))
      .query(async ({ input }) => {
        return ecmdJourneyDb.getCommunityRecords(
          input.limit,
          input.offset,
          input.stage,
          input.level
        );
      }),

    // Like a record
    likeRecord: protectedProcedure
      .input(z.object({
        recordId: z.number(),
      }))
      .mutation(async ({ ctx, input }) => {
        await ecmdJourneyDb.likeRecord(input.recordId, ctx.user.id);
        return { success: true };
      }),

    // Unlike a record
    unlikeRecord: protectedProcedure
      .input(z.object({
        recordId: z.number(),
      }))
      .mutation(async ({ ctx, input }) => {
        await ecmdJourneyDb.unlikeRecord(input.recordId, ctx.user.id);
        return { success: true };
      }),

    // Check if user liked a record
    hasLiked: protectedProcedure
      .input(z.object({
        recordId: z.number(),
      }))
      .query(async ({ ctx, input }) => {
        return ecmdJourneyDb.hasUserLikedRecord(input.recordId, ctx.user.id);
      }),

    // Add a comment
    addComment: protectedProcedure
      .input(z.object({
        recordId: z.number(),
        content: z.string().min(1).max(500),
      }))
      .mutation(async ({ ctx, input }) => {
        await ecmdJourneyDb.addComment(input.recordId, ctx.user.id, input.content);
        return { success: true };
      }),

    // Get comments for a record
    getComments: protectedProcedure
      .input(z.object({
        recordId: z.number(),
      }))
      .query(async ({ input }) => {
        return ecmdJourneyDb.getRecordComments(input.recordId);
      }),

    // Delete a comment
    deleteComment: protectedProcedure
      .input(z.object({
        commentId: z.number(),
      }))
      .mutation(async ({ ctx, input }) => {
        await ecmdJourneyDb.deleteComment(input.commentId, ctx.user.id);
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
