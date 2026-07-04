import { pgTable, serial, text, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const certificatesTable = pgTable("certificates", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  issuer: text("issuer").notNull(),
  issueDate: text("issue_date"),
  category: text("category").default("Machine Learning"),
  description: text("description"),
  credentialUrl: text("credential_url"),
  imageUrl: text("image_url"),
  status: text("status").default("Completed"),
  order: integer("order").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertCertificateSchema = createInsertSchema(certificatesTable).omit({ id: true, createdAt: true });
export type Certificate = typeof certificatesTable.$inferSelect;
export type InsertCertificate = z.infer<typeof insertCertificateSchema>;
