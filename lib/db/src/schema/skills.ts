import { pgTable, serial, text, timestamp, jsonb, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const skillsTable = pgTable("skills", {
  id: serial("id").primaryKey(),
  category: text("category").notNull(),
  items: jsonb("items").$type<string[]>().notNull().default([]),
  icon: text("icon").default("Wrench"),
  order: integer("order").default(0),
  updatedAt: timestamp("updated_at").defaultNow().$onUpdateFn(() => new Date()),
});

export const insertSkillSchema = createInsertSchema(skillsTable).omit({ id: true, updatedAt: true });
export type Skill = typeof skillsTable.$inferSelect;
export type InsertSkill = z.infer<typeof insertSkillSchema>;
