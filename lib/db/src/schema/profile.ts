import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const profileTable = pgTable("profile", {
  id: serial("id").primaryKey(),
  name: text("name").notNull().default("Karthik Tunuguntla"),
  title: text("title").notNull().default("Aspiring Data Scientist | Machine Learning Engineer"),
  tagline: text("tagline").default("Building intelligent, data-driven solutions through ML, Data Science, and AI."),
  about1: text("about1").default("I'm an aspiring Data Scientist and Machine Learning Engineer pursuing a B.Tech in AI & ML. I enjoy solving real-world problems using Machine Learning and Data Science while continuously expanding my technical skills."),
  about2: text("about2").default("My goal is to build intelligent AI-powered solutions that create meaningful impact. Whether it's optimizing recommendation engines or building scalable APIs, I obsess over performance, precision, and clean code."),
  email: text("email").default("karthiktunuguntla000@gmail.com"),
  phone: text("phone"),
  location: text("location").default("Vijayawada, Andhra Pradesh, India"),
  linkedin: text("linkedin").default("https://www.linkedin.com/in/karthiktunuguntla/"),
  github: text("github").default("https://github.com/karthiktunuguntla"),
  photoUrl: text("photo_url"),
  resumeUrl: text("resume_url"),
  careerGoal: text("career_goal").default("To become a world-class Machine Learning Engineer and contribute to impactful AI systems."),
  cgpa: text("cgpa").default("8.43"),
  college: text("college").default("DVR & Dr. HS MIC College of Technology"),
  graduationYear: text("graduation_year").default("2027"),
  updatedAt: timestamp("updated_at").defaultNow().$onUpdateFn(() => new Date()),
});

export const insertProfileSchema = createInsertSchema(profileTable).omit({ id: true, updatedAt: true });
export type Profile = typeof profileTable.$inferSelect;
export type InsertProfile = z.infer<typeof insertProfileSchema>;
