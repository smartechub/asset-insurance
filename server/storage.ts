import { db } from "./db";
import { claims, type InsertClaim, type Claim } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getClaims(): Promise<Claim[]>;
  getClaim(id: number): Promise<Claim | undefined>;
  createClaim(claim: InsertClaim): Promise<Claim>;
  updateClaim(id: number, claim: Partial<InsertClaim>): Promise<Claim | undefined>;
}

export class DatabaseStorage implements IStorage {
  async getClaims(): Promise<Claim[]> {
    return await db.select().from(claims);
  }

  async getClaim(id: number): Promise<Claim | undefined> {
    const [claim] = await db.select().from(claims).where(eq(claims.id, id));
    return claim;
  }

  async createClaim(insertClaim: InsertClaim): Promise<Claim> {
    const [claim] = await db.insert(claims).values(insertClaim).returning();
    return claim;
  }

  async updateClaim(id: number, updateData: Partial<InsertClaim>): Promise<Claim | undefined> {
    const [claim] = await db.update(claims).set(updateData).where(eq(claims.id, id)).returning();
    return claim;
  }
}

export const storage = new DatabaseStorage();
