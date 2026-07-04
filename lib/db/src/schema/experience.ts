import { pgTable, serial, text, timestamp, jsonb, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const experienceTable = pgTable("experience", {
  id: serial("id").primaryKey(),
  company: text("company").notNull(),
  role: text("role").notNull(),
  duration: text("duration"),
  status: text("status").default("Completed"),
  responsibilities: jsonb("responsibilities").$type<string[]>().default([]),
  technologies: jsonb("technologies").$type<string[]>().default([]),
  logoUrl: text("logo_url"),
  order: integer("order").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertExperienceSchema = createInsertSchema(experienceTable).omit({ id: true, createdAt: true });
export type Experience = typeof experienceTable.$inferSelect;
export type InsertExperience = z.infer<typeof insertExperienceSchema>;
