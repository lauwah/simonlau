import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as surveyDb from "./surveyDb";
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
});

export type AppRouter = typeof appRouter;
