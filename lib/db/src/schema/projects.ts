import { pgTable, serial, text, timestamp, jsonb, boolean, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const projectsTable = pgTable("projects", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  subtitle: text("subtitle"),
  overview: text("overview"),
  problem: text("problem"),
  solution: text("solution"),
  contributions: text("contributions"),
  techStack: jsonb("tech_stack").$type<string[]>().default([]),
  features: jsonb("features").$type<string[]>().default([]),
  challenges: text("challenges"),
  futureImprovements: text("future_improvements"),
  githubUrl: text("github_url"),
  demoUrl: text("demo_url"),
  status: text("status").default("Completed"),
  category: text("category"),
  thumbnailUrl: text("thumbnail_url"),
  architectureUrl: text("architecture_url"),
  screenshots: jsonb("screenshots").$type<string[]>().default([]),
  featured: boolean("featured").default(false),
  order: integer("order").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow().$onUpdateFn(() => new Date()),
});

export const insertProjectSchema = createInsertSchema(projectsTable).omit({ id: true, createdAt: true, updatedAt: true });
export type Project = typeof projectsTable.$inferSelect;
export type InsertProject = z.infer<typeof insertProjectSchema>;
