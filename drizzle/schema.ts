import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Authorized teachers whitelist
 * Stores email addresses of teachers who are allowed to access the survey
 */
export const authorizedTeachers = mysqlTable("authorized_teachers", {
  id: int("id").autoincrement().primaryKey(),
  email: varchar("email", { length: 320 }).notNull().unique(),
  name: text("name"),
  addedBy: int("addedBy"), // admin user id who added this teacher
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type AuthorizedTeacher = typeof authorizedTeachers.$inferSelect;
export type InsertAuthorizedTeacher = typeof authorizedTeachers.$inferInsert;

/**
 * Survey responses - main table
 * Stores basic information about each survey submission
 */
export const surveys = mysqlTable("surveys", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(), // reference to users table
  teacherEmail: varchar("teacherEmail", { length: 320 }).notNull(),
  teacherName: text("teacherName"),
  
  // Basic information
  subjects: text("subjects"), // JSON array of subjects
  teachingYears: varchar("teachingYears", { length: 50 }),
  hasAiTraining: varchar("hasAiTraining", { length: 10 }), // yes/no
  
  // ECMD self-assessment
  ecmdStage: mysqlEnum("ecmdStage", ["E", "C", "M", "D"]),
  ecmdEngageChecks: text("ecmdEngageChecks"), // JSON array
  ecmdCreateChecks: text("ecmdCreateChecks"), // JSON array
  ecmdManageChecks: text("ecmdManageChecks"), // JSON array
  ecmdDesignChecks: text("ecmdDesignChecks"), // JSON array
  
  // Status
  status: mysqlEnum("status", ["draft", "submitted"]).default("draft").notNull(),
  submittedAt: timestamp("submittedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Survey = typeof surveys.$inferSelect;
export type InsertSurvey = typeof surveys.$inferInsert;

/**
 * Tool usage information
 * Stores which tools teachers use and how frequently
 */
export const surveyToolUsage = mysqlTable("survey_tool_usage", {
  id: int("id").autoincrement().primaryKey(),
  surveyId: int("surveyId").notNull(),
  
  // eClass PIA Gen functions
  eclassPiaUsed: varchar("eclassPiaUsed", { length: 10 }), // yes/no
  eclassPiaFeatures: text("eclassPiaFeatures"), // JSON array
  eclassPiaFrequency: varchar("eclassPiaFrequency", { length: 50 }),
  
  // Other tools
  toolsUsed: text("toolsUsed"), // JSON array of tool names
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type SurveyToolUsage = typeof surveyToolUsage.$inferSelect;
export type InsertSurveyToolUsage = typeof surveyToolUsage.$inferInsert;

/**
 * Teaching scenarios and applications
 * Stores how teachers apply AI in their teaching
 */
export const surveyScenarios = mysqlTable("survey_scenarios", {
  id: int("id").autoincrement().primaryKey(),
  surveyId: int("surveyId").notNull(),
  
  // Teaching scenarios
  scenarios: text("scenarios"), // JSON array
  successCase: text("successCase"), // open-ended text
  
  // Impact
  impacts: text("impacts"), // JSON array of perceived changes
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type SurveyScenario = typeof surveyScenarios.$inferSelect;
export type InsertSurveyScenario = typeof surveyScenarios.$inferInsert;

/**
 * Challenges and support needs
 * Stores difficulties teachers face and support they need
 */
export const surveyChallenges = mysqlTable("survey_challenges", {
  id: int("id").autoincrement().primaryKey(),
  surveyId: int("surveyId").notNull(),
  
  // Challenges
  challenges: text("challenges"), // JSON array
  
  // Support needed
  supportNeeded: text("supportNeeded"), // JSON array
  
  // Suggestions
  suggestions: text("suggestions"), // open-ended text
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type SurveyChallenge = typeof surveyChallenges.$inferSelect;
export type InsertSurveyChallenge = typeof surveyChallenges.$inferInsert;

/**
 * Digital literacy integration
 * Stores how teachers integrate digital literacy in teaching
 */
export const surveyDigitalLiteracy = mysqlTable("survey_digital_literacy", {
  id: int("id").autoincrement().primaryKey(),
  surveyId: int("surveyId").notNull(),
  
  // Topics covered in teaching
  topicsCovered: text("topicsCovered"), // JSON array
  
  // Student needs
  studentNeeds: text("studentNeeds"), // JSON array
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type SurveyDigitalLiteracy = typeof surveyDigitalLiteracy.$inferSelect;
export type InsertSurveyDigitalLiteracy = typeof surveyDigitalLiteracy.$inferInsert;

/**
 * Survey questions configuration
 * Allows admin to customize survey questions
 */
export const surveyQuestions = mysqlTable("survey_questions", {
  id: int("id").autoincrement().primaryKey(),
  sectionId: varchar("sectionId", { length: 100 }).notNull(), // e.g., "basic_info", "ecmd_assessment"
  sectionTitle: varchar("sectionTitle", { length: 200 }).notNull(),
  questionId: varchar("questionId", { length: 100 }).notNull(),
  questionType: mysqlEnum("questionType", ["single", "multiple", "text", "scale"]).notNull(),
  questionText: text("questionText").notNull(),
  options: text("options"), // JSON array for single/multiple choice
  required: varchar("required", { length: 10 }).default("yes").notNull(),
  order: int("order").notNull(),
  active: varchar("active", { length: 10 }).default("yes").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SurveyQuestion = typeof surveyQuestions.$inferSelect;
export type InsertSurveyQuestion = typeof surveyQuestions.$inferInsert;
/**
 * ========================================
 * ECMD Journey Recording System Tables
 * ========================================
 */

/**
 * ECMD Journey Records
 * Stores user's learning experiences in the ECMD framework
 */
export const ecmdJourneyRecords = mysqlTable("ecmd_journey_records", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(), // reference to users table
  
  // ECMD position
  stage: mysqlEnum("stage", ["engage", "create", "manage", "design"]).notNull(),
  level: mysqlEnum("level", ["basic", "proficient", "advanced"]).notNull(),
  
  // Record content
  title: varchar("title", { length: 200 }).notNull(),
  aiTools: text("aiTools").notNull(), // AI tools used (comma-separated or JSON)
  scenario: varchar("scenario", { length: 100 }).notNull(), // teaching_design, classroom, assessment, admin, personal_learning, research, other
  description: text("description").notNull(), // what was done
  prompt: text("prompt"), // key prompt used (optional)
  
  // Reflection
  reflection: text("reflection").notNull(), // learning insights (min 30 chars)
  challenges: text("challenges"), // challenges encountered (optional)
  solutions: text("solutions"), // how challenges were solved (optional)
  improvements: text("improvements"), // what to improve next time (optional)
  
  // Attachments
  attachments: text("attachments"), // JSON array of file URLs
  
  // Privacy and engagement
  visibility: mysqlEnum("visibility", ["private", "school", "public"]).default("private").notNull(),
  likesCount: int("likesCount").default(0).notNull(),
  commentsCount: int("commentsCount").default(0).notNull(),
  
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ECMDJourneyRecord = typeof ecmdJourneyRecords.$inferSelect;
export type InsertECMDJourneyRecord = typeof ecmdJourneyRecords.$inferInsert;

/**
 * ECMD Journey Likes
 * Tracks which users liked which records
 */
export const ecmdJourneyLikes = mysqlTable("ecmd_journey_likes", {
  id: int("id").autoincrement().primaryKey(),
  recordId: int("recordId").notNull(),
  userId: int("userId").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ECMDJourneyLike = typeof ecmdJourneyLikes.$inferSelect;
export type InsertECMDJourneyLike = typeof ecmdJourneyLikes.$inferInsert;

/**
 * ECMD Journey Comments
 * Stores comments on records
 */
export const ecmdJourneyComments = mysqlTable("ecmd_journey_comments", {
  id: int("id").autoincrement().primaryKey(),
  recordId: int("recordId").notNull(),
  userId: int("userId").notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ECMDJourneyComment = typeof ecmdJourneyComments.$inferSelect;
export type InsertECMDJourneyComment = typeof ecmdJourneyComments.$inferInsert;

/**
 * User ECMD Profile Extension
 * Extends user table with ECMD-specific data
 */
export const userEcmdProfiles = mysqlTable("user_ecmd_profiles", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().unique(),
  
  // User info
  department: varchar("department", { length: 100 }), // subject/grade
  userType: mysqlEnum("userType", ["teacher", "student"]).default("teacher").notNull(),
  
  // Progress tracking
  level: int("level").default(1).notNull(), // current level (1-7)
  experience: int("experience").default(0).notNull(), // total experience points
  
  // Statistics
  totalRecords: int("totalRecords").default(0).notNull(),
  completedCells: int("completedCells").default(0).notNull(), // cells with 2+ records
  inProgressCells: int("inProgressCells").default(0).notNull(), // cells with 1 record
  
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type UserECMDProfile = typeof userEcmdProfiles.$inferSelect;
export type InsertUserECMDProfile = typeof userEcmdProfiles.$inferInsert;
