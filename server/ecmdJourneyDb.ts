/**
 * Database operations for ECMD Journey Recording System
 */

import { eq, and, desc, sql } from "drizzle-orm";
import { getDb } from "./db";
import {
  ecmdJourneyRecords,
  ecmdJourneyLikes,
  ecmdJourneyComments,
  userEcmdProfiles,
  users,
  type ECMDJourneyRecord,
  type InsertECMDJourneyRecord,
  type UserECMDProfile,
  type InsertUserECMDProfile,
} from "../drizzle/schema";
import type { ECMDStage, ECMDLevel } from "../shared/ecmdData";

/**
 * ========================================
 * User ECMD Profile Operations
 * ========================================
 */

/**
 * Get or create user ECMD profile
 */
export async function getOrCreateUserEcmdProfile(userId: number): Promise<UserECMDProfile> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  // Try to get existing profile
  const existing = await db
    .select()
    .from(userEcmdProfiles)
    .where(eq(userEcmdProfiles.userId, userId))
    .limit(1);

  if (existing.length > 0) {
    return existing[0];
  }

  // Create new profile
  const [newProfile] = await db
    .insert(userEcmdProfiles)
    .values({
      userId,
      userType: "teacher", // default, can be updated later
      level: 1,
      experience: 0,
      totalRecords: 0,
      completedCells: 0,
      inProgressCells: 0,
    })
    .$returningId();

  const [profile] = await db
    .select()
    .from(userEcmdProfiles)
    .where(eq(userEcmdProfiles.id, newProfile.id));

  return profile;
}

/**
 * Update user ECMD profile
 */
export async function updateUserEcmdProfile(
  userId: number,
  updates: Partial<InsertUserECMDProfile>
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db
    .update(userEcmdProfiles)
    .set(updates)
    .where(eq(userEcmdProfiles.userId, userId));
}

/**
 * Get user's ECMD progress by cell
 * Returns count of records for each ECMD cell
 */
export async function getUserEcmdProgress(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const records = await db
    .select({
      stage: ecmdJourneyRecords.stage,
      level: ecmdJourneyRecords.level,
      count: sql<number>`count(*)`,
    })
    .from(ecmdJourneyRecords)
    .where(eq(ecmdJourneyRecords.userId, userId))
    .groupBy(ecmdJourneyRecords.stage, ecmdJourneyRecords.level);

  // Convert to map for easy lookup
  const progressMap: Record<string, number> = {};
  for (const record of records) {
    const key = `${record.stage}-${record.level}`;
    progressMap[key] = Number(record.count);
  }

  return progressMap;
}

/**
 * Recalculate and update user statistics
 */
export async function recalculateUserStats(userId: number) {
  const progressMap = await getUserEcmdProgress(userId);
  
  let completedCells = 0;
  let inProgressCells = 0;
  let totalRecords = 0;

  for (const count of Object.values(progressMap)) {
    totalRecords += count;
    if (count >= 2) {
      completedCells++;
    } else if (count === 1) {
      inProgressCells++;
    }
  }

  // Calculate level based on completed cells
  let level = 1;
  if (completedCells >= 12) level = 7; // AI Master
  else if (completedCells >= 10) level = 6; // AI Expert
  else if (completedCells >= 7) level = 5; // AI Practitioner
  else if (completedCells >= 5) level = 4; // AI Applier
  else if (completedCells >= 3) level = 3; // AI Learner
  else if (completedCells >= 1) level = 2; // AI Explorer
  else level = 1; // AI Beginner

  await updateUserEcmdProfile(userId, {
    totalRecords,
    completedCells,
    inProgressCells,
    level,
    experience: totalRecords * 10, // 10 XP per record
  });
}

/**
 * ========================================
 * Journey Record Operations
 * ========================================
 */

/**
 * Create a new journey record
 */
export async function createJourneyRecord(data: InsertECMDJourneyRecord): Promise<ECMDJourneyRecord> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const [result] = await db
    .insert(ecmdJourneyRecords)
    .values(data)
    .$returningId();

  // Recalculate user stats
  await recalculateUserStats(data.userId);

  const [record] = await db
    .select()
    .from(ecmdJourneyRecords)
    .where(eq(ecmdJourneyRecords.id, result.id));

  return record;
}

/**
 * Get a single journey record by ID
 */
export async function getJourneyRecordById(recordId: number): Promise<ECMDJourneyRecord | null> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const [record] = await db
    .select()
    .from(ecmdJourneyRecords)
    .where(eq(ecmdJourneyRecords.id, recordId))
    .limit(1);

  return record || null;
}

/**
 * Get all journey records for a user
 */
export async function getUserJourneyRecords(userId: number): Promise<ECMDJourneyRecord[]> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db
    .select()
    .from(ecmdJourneyRecords)
    .where(eq(ecmdJourneyRecords.userId, userId))
    .orderBy(desc(ecmdJourneyRecords.createdAt));
}

/**
 * Get journey records for a specific ECMD cell
 */
export async function getCellJourneyRecords(
  userId: number,
  stage: ECMDStage,
  level: ECMDLevel
): Promise<ECMDJourneyRecord[]> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db
    .select()
    .from(ecmdJourneyRecords)
    .where(
      and(
        eq(ecmdJourneyRecords.userId, userId),
        eq(ecmdJourneyRecords.stage, stage),
        eq(ecmdJourneyRecords.level, level)
      )
    )
    .orderBy(desc(ecmdJourneyRecords.createdAt));
}

/**
 * Update a journey record
 */
export async function updateJourneyRecord(
  recordId: number,
  userId: number,
  updates: Partial<InsertECMDJourneyRecord>
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db
    .update(ecmdJourneyRecords)
    .set(updates)
    .where(
      and(
        eq(ecmdJourneyRecords.id, recordId),
        eq(ecmdJourneyRecords.userId, userId)
      )
    );

  // Recalculate stats if stage/level changed
  if (updates.stage || updates.level) {
    await recalculateUserStats(userId);
  }
}

/**
 * Delete a journey record
 */
export async function deleteJourneyRecord(recordId: number, userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db
    .delete(ecmdJourneyRecords)
    .where(
      and(
        eq(ecmdJourneyRecords.id, recordId),
        eq(ecmdJourneyRecords.userId, userId)
      )
    );

  // Recalculate user stats
  await recalculateUserStats(userId);
}

/**
 * Get community records (public and school-visible)
 * Includes user information
 */
export async function getCommunityRecords(
  limit: number = 20,
  offset: number = 0,
  stage?: ECMDStage,
  level?: ECMDLevel
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  let query = db
    .select({
      record: ecmdJourneyRecords,
      user: {
        id: users.id,
        name: users.name,
      },
    })
    .from(ecmdJourneyRecords)
    .innerJoin(users, eq(ecmdJourneyRecords.userId, users.id))
    .where(sql`${ecmdJourneyRecords.visibility} IN ('school', 'public')`)
    .$dynamic();

  if (stage) {
    query = query.where(eq(ecmdJourneyRecords.stage, stage));
  }

  if (level) {
    query = query.where(eq(ecmdJourneyRecords.level, level));
  }

  return query
    .orderBy(desc(ecmdJourneyRecords.createdAt))
    .limit(limit)
    .offset(offset);
}

/**
 * ========================================
 * Like Operations
 * ========================================
 */

/**
 * Like a record
 */
export async function likeRecord(recordId: number, userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  // Check if already liked
  const existing = await db
    .select()
    .from(ecmdJourneyLikes)
    .where(
      and(
        eq(ecmdJourneyLikes.recordId, recordId),
        eq(ecmdJourneyLikes.userId, userId)
      )
    )
    .limit(1);

  if (existing.length > 0) {
    return; // Already liked
  }

  // Add like
  await db.insert(ecmdJourneyLikes).values({
    recordId,
    userId,
  });

  // Update likes count
  await db
    .update(ecmdJourneyRecords)
    .set({
      likesCount: sql`${ecmdJourneyRecords.likesCount} + 1`,
    })
    .where(eq(ecmdJourneyRecords.id, recordId));
}

/**
 * Unlike a record
 */
export async function unlikeRecord(recordId: number, userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db
    .delete(ecmdJourneyLikes)
    .where(
      and(
        eq(ecmdJourneyLikes.recordId, recordId),
        eq(ecmdJourneyLikes.userId, userId)
      )
    );

  // Update likes count
  await db
    .update(ecmdJourneyRecords)
    .set({
      likesCount: sql`${ecmdJourneyRecords.likesCount} - 1`,
    })
    .where(eq(ecmdJourneyRecords.id, recordId));
}

/**
 * Check if user liked a record
 */
export async function hasUserLikedRecord(recordId: number, userId: number): Promise<boolean> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const [result] = await db
    .select()
    .from(ecmdJourneyLikes)
    .where(
      and(
        eq(ecmdJourneyLikes.recordId, recordId),
        eq(ecmdJourneyLikes.userId, userId)
      )
    )
    .limit(1);

  return !!result;
}

/**
 * ========================================
 * Comment Operations
 * ========================================
 */

/**
 * Add a comment to a record
 */
export async function addComment(recordId: number, userId: number, content: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.insert(ecmdJourneyComments).values({
    recordId,
    userId,
    content,
  });

  // Update comments count
  await db
    .update(ecmdJourneyRecords)
    .set({
      commentsCount: sql`${ecmdJourneyRecords.commentsCount} + 1`,
    })
    .where(eq(ecmdJourneyRecords.id, recordId));
}

/**
 * Get comments for a record
 */
export async function getRecordComments(recordId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db
    .select({
      comment: ecmdJourneyComments,
      user: {
        id: users.id,
        name: users.name,
      },
    })
    .from(ecmdJourneyComments)
    .innerJoin(users, eq(ecmdJourneyComments.userId, users.id))
    .where(eq(ecmdJourneyComments.recordId, recordId))
    .orderBy(desc(ecmdJourneyComments.createdAt));
}

/**
 * Delete a comment
 */
export async function deleteComment(commentId: number, userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  // Get the comment first to get recordId
  const [comment] = await db
    .select()
    .from(ecmdJourneyComments)
    .where(
      and(
        eq(ecmdJourneyComments.id, commentId),
        eq(ecmdJourneyComments.userId, userId)
      )
    )
    .limit(1);

  if (!comment) {
    return;
  }

  await db
    .delete(ecmdJourneyComments)
    .where(eq(ecmdJourneyComments.id, commentId));

  // Update comments count
  await db
    .update(ecmdJourneyRecords)
    .set({
      commentsCount: sql`${ecmdJourneyRecords.commentsCount} - 1`,
    })
    .where(eq(ecmdJourneyRecords.id, comment.recordId));
}
