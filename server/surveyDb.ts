import { getDb } from "./db";
import { 
  authorizedTeachers, 
  surveys, 
  surveyToolUsage, 
  surveyScenarios, 
  surveyChallenges, 
  surveyDigitalLiteracy,
  type InsertAuthorizedTeacher,
  type InsertSurvey,
  type InsertSurveyToolUsage,
  type InsertSurveyScenario,
  type InsertSurveyChallenge,
  type InsertSurveyDigitalLiteracy
} from "../drizzle/schema";
import { eq, desc } from "drizzle-orm";

/**
 * Authorized Teachers Management
 */

export async function isTeacherAuthorized(email: string): Promise<boolean> {
  // Check if email ends with @ucc.edu.hk
  if (email.endsWith('@ucc.edu.hk')) {
    return true;
  }
  
  const db = await getDb();
  if (!db) return false;
  
  // Check whitelist
  const teacher = await db
    .select()
    .from(authorizedTeachers)
    .where(eq(authorizedTeachers.email, email))
    .limit(1);
  
  return teacher.length > 0;
}

export async function getAllAuthorizedTeachers() {
  const db = await getDb();
  if (!db) return [];
  
  return db
    .select()
    .from(authorizedTeachers)
    .orderBy(desc(authorizedTeachers.createdAt));
}

export async function addAuthorizedTeacher(data: InsertAuthorizedTeacher) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  
  return db.insert(authorizedTeachers).values(data);
}

export async function removeAuthorizedTeacher(email: string) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  
  return db.delete(authorizedTeachers).where(eq(authorizedTeachers.email, email));
}

export async function batchAddAuthorizedTeachers(emails: string[], addedBy: number) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  
  const values = emails.map(email => ({
    email,
    addedBy,
  }));
  
  // Insert one by one to handle duplicates gracefully
  const results = [];
  for (const value of values) {
    try {
      const result = await db.insert(authorizedTeachers).values(value);
      results.push(result);
    } catch (error: any) {
      // Skip duplicate entries
      if (error.code !== 'ER_DUP_ENTRY') {
        throw error;
      }
    }
  }
  
  return results;
}

/**
 * Survey Management
 */

export async function getUserSurvey(userId: number) {
  const db = await getDb();
  if (!db) return null;
  
  const survey = await db
    .select()
    .from(surveys)
    .where(eq(surveys.userId, userId))
    .limit(1);
  
  if (survey.length === 0) return null;
  
  const surveyId = survey[0].id;
  
  // Get related data
  const [toolUsage, scenarios, challenges, digitalLiteracy] = await Promise.all([
    db.select().from(surveyToolUsage).where(eq(surveyToolUsage.surveyId, surveyId)).limit(1),
    db.select().from(surveyScenarios).where(eq(surveyScenarios.surveyId, surveyId)).limit(1),
    db.select().from(surveyChallenges).where(eq(surveyChallenges.surveyId, surveyId)).limit(1),
    db.select().from(surveyDigitalLiteracy).where(eq(surveyDigitalLiteracy.surveyId, surveyId)).limit(1),
  ]);
  
  return {
    survey: survey[0],
    toolUsage: toolUsage[0] || null,
    scenarios: scenarios[0] || null,
    challenges: challenges[0] || null,
    digitalLiteracy: digitalLiteracy[0] || null,
  };
}

export async function createOrUpdateSurvey(
  userId: number,
  email: string,
  name: string | null,
  data: {
    subjects?: string[];
    teachingYears?: string;
    hasAiTraining?: string;
    ecmdStage?: "E" | "C" | "M" | "D";
    ecmdEngageChecks?: string[];
    ecmdCreateChecks?: string[];
    ecmdManageChecks?: string[];
    ecmdDesignChecks?: string[];
    status?: "draft" | "submitted";
  }
) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  
  // Check if survey exists
  const existing = await db
    .select()
    .from(surveys)
    .where(eq(surveys.userId, userId))
    .limit(1);
  
  const surveyData: InsertSurvey = {
    userId,
    teacherEmail: email,
    teacherName: name,
    subjects: data.subjects ? JSON.stringify(data.subjects) : null,
    teachingYears: data.teachingYears || null,
    hasAiTraining: data.hasAiTraining || null,
    ecmdStage: data.ecmdStage || null,
    ecmdEngageChecks: data.ecmdEngageChecks ? JSON.stringify(data.ecmdEngageChecks) : null,
    ecmdCreateChecks: data.ecmdCreateChecks ? JSON.stringify(data.ecmdCreateChecks) : null,
    ecmdManageChecks: data.ecmdManageChecks ? JSON.stringify(data.ecmdManageChecks) : null,
    ecmdDesignChecks: data.ecmdDesignChecks ? JSON.stringify(data.ecmdDesignChecks) : null,
    status: data.status || "draft",
    submittedAt: data.status === "submitted" ? new Date() : null,
  };
  
  if (existing.length > 0) {
    // Update
    await db
      .update(surveys)
      .set(surveyData)
      .where(eq(surveys.id, existing[0].id));
    return existing[0].id;
  } else {
    // Insert
    const result = await db.insert(surveys).values(surveyData);
    return result[0].insertId;
  }
}

export async function saveSurveyToolUsage(
  surveyId: number,
  data: {
    eclassPiaUsed?: string;
    eclassPiaFeatures?: string[];
    eclassPiaFrequency?: string;
    toolsUsed?: string[];
  }
) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  
  // Check if exists
  const existing = await db
    .select()
    .from(surveyToolUsage)
    .where(eq(surveyToolUsage.surveyId, surveyId))
    .limit(1);
  
  const toolData: InsertSurveyToolUsage = {
    surveyId,
    eclassPiaUsed: data.eclassPiaUsed || null,
    eclassPiaFeatures: data.eclassPiaFeatures ? JSON.stringify(data.eclassPiaFeatures) : null,
    eclassPiaFrequency: data.eclassPiaFrequency || null,
    toolsUsed: data.toolsUsed ? JSON.stringify(data.toolsUsed) : null,
  };
  
  if (existing.length > 0) {
    await db
      .update(surveyToolUsage)
      .set(toolData)
      .where(eq(surveyToolUsage.id, existing[0].id));
  } else {
    await db.insert(surveyToolUsage).values(toolData);
  }
}

export async function saveSurveyScenarios(
  surveyId: number,
  data: {
    scenarios?: string[];
    successCase?: string;
    impacts?: string[];
  }
) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  
  const existing = await db
    .select()
    .from(surveyScenarios)
    .where(eq(surveyScenarios.surveyId, surveyId))
    .limit(1);
  
  const scenarioData: InsertSurveyScenario = {
    surveyId,
    scenarios: data.scenarios ? JSON.stringify(data.scenarios) : null,
    successCase: data.successCase || null,
    impacts: data.impacts ? JSON.stringify(data.impacts) : null,
  };
  
  if (existing.length > 0) {
    await db
      .update(surveyScenarios)
      .set(scenarioData)
      .where(eq(surveyScenarios.id, existing[0].id));
  } else {
    await db.insert(surveyScenarios).values(scenarioData);
  }
}

export async function saveSurveyChallenges(
  surveyId: number,
  data: {
    challenges?: string[];
    supportNeeded?: string[];
    suggestions?: string;
  }
) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  
  const existing = await db
    .select()
    .from(surveyChallenges)
    .where(eq(surveyChallenges.surveyId, surveyId))
    .limit(1);
  
  const challengeData: InsertSurveyChallenge = {
    surveyId,
    challenges: data.challenges ? JSON.stringify(data.challenges) : null,
    supportNeeded: data.supportNeeded ? JSON.stringify(data.supportNeeded) : null,
    suggestions: data.suggestions || null,
  };
  
  if (existing.length > 0) {
    await db
      .update(surveyChallenges)
      .set(challengeData)
      .where(eq(surveyChallenges.id, existing[0].id));
  } else {
    await db.insert(surveyChallenges).values(challengeData);
  }
}

export async function saveSurveyDigitalLiteracy(
  surveyId: number,
  data: {
    topicsCovered?: string[];
    studentNeeds?: string[];
  }
) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  
  const existing = await db
    .select()
    .from(surveyDigitalLiteracy)
    .where(eq(surveyDigitalLiteracy.surveyId, surveyId))
    .limit(1);
  
  const literacyData: InsertSurveyDigitalLiteracy = {
    surveyId,
    topicsCovered: data.topicsCovered ? JSON.stringify(data.topicsCovered) : null,
    studentNeeds: data.studentNeeds ? JSON.stringify(data.studentNeeds) : null,
  };
  
  if (existing.length > 0) {
    await db
      .update(surveyDigitalLiteracy)
      .set(literacyData)
      .where(eq(surveyDigitalLiteracy.id, existing[0].id));
  } else {
    await db.insert(surveyDigitalLiteracy).values(literacyData);
  }
}

/**
 * Survey Statistics
 */

export async function getAllSurveys() {
  const db = await getDb();
  if (!db) return [];
  
  return db
    .select()
    .from(surveys)
    .where(eq(surveys.status, "submitted"))
    .orderBy(desc(surveys.submittedAt));
}

export async function getSurveyStats() {
  const allSurveys = await getAllSurveys();
  
  // ECMD stage distribution
  const ecmdDistribution = {
    E: 0,
    C: 0,
    M: 0,
    D: 0,
  };
  
  allSurveys.forEach((survey) => {
    if (survey.ecmdStage && survey.ecmdStage in ecmdDistribution) {
      ecmdDistribution[survey.ecmdStage as keyof typeof ecmdDistribution]++;
    }
  });
  
  return {
    totalResponses: allSurveys.length,
    ecmdDistribution,
    surveys: allSurveys,
  };
}
