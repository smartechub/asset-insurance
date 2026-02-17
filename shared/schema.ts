import { pgTable, text, serial, integer, boolean, timestamp, date, decimal, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const claims = pgTable("claims", {
  id: serial("id").primaryKey(),
  employeeId: text("employee_id").notNull(),
  employeeName: text("employee_name").notNull(),
  inventoryNo: text("inventory_no").notNull(),
  assetType: text("asset_type").notNull(), // Laptop, Desktop
  damageDate: date("damage_date").notNull(),
  repairDate: date("repair_date"),
  effectedPart: text("effected_part"),
  caseId: text("case_id"),
  serialNo: text("serial_no").notNull(),
  payableAmount: decimal("payable_amount", { precision: 10, scale: 2 }),
  recoverAmount: decimal("recover_amount", { precision: 10, scale: 2 }),
  fileCharge: decimal("file_charge", { precision: 10, scale: 2 }),
  claimStatus: text("claim_status").default("Pending").notNull(), // Pending, Hold
  employeeFileChargeStatus: text("employee_file_charge_status").default("Pending").notNull(), // Pending, Complete
  remark: text("remark"),
  
  // File paths/URLs
  damageImagesUrl: text("damage_images_url"),
  repairImagesUrl: text("repair_images_url"),
  quotationUrl: text("quotation_url"),
  invoiceUrl: text("invoice_url"),
  claimFormUrl: text("claim_form_url"),
  otherDocumentsUrl: text("other_documents_url"),

  createdAt: timestamp("created_at").defaultNow(),
});

export const insertClaimSchema = createInsertSchema(claims).omit({ 
  id: true, 
  createdAt: true 
});

export type Claim = typeof claims.$inferSelect;
export type InsertClaim = z.infer<typeof insertClaimSchema>;
