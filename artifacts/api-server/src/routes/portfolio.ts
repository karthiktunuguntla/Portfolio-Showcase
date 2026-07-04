import { Router } from "express";
import { db } from "@workspace/db";
import {
  profileTable,
  projectsTable,
  certificatesTable,
  experienceTable,
  achievementsTable,
  skillsTable,
} from "@workspace/db/schema";
import { asc } from "drizzle-orm";

const router = Router();

router.get("/portfolio/profile", async (req, res) => {
  try {
    const [profile] = await db.select().from(profileTable).limit(1);
    if (!profile) {
      res.status(404).json({ error: "Profile not found" });
      return;
    }
    res.json(profile);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch profile");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/portfolio/projects", async (req, res) => {
  try {
    const projects = await db
      .select()
      .from(projectsTable)
      .orderBy(asc(projectsTable.order));
    res.json(projects);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch projects");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/portfolio/certificates", async (req, res) => {
  try {
    const certificates = await db
      .select()
      .from(certificatesTable)
      .orderBy(asc(certificatesTable.order));
    res.json(certificates);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch certificates");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/portfolio/experience", async (req, res) => {
  try {
    const experience = await db
      .select()
      .from(experienceTable)
      .orderBy(asc(experienceTable.order));
    res.json(experience);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch experience");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/portfolio/achievements", async (req, res) => {
  try {
    const achievements = await db
      .select()
      .from(achievementsTable)
      .orderBy(asc(achievementsTable.order));
    res.json(achievements);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch achievements");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/portfolio/skills", async (req, res) => {
  try {
    const skills = await db
      .select()
      .from(skillsTable)
      .orderBy(asc(skillsTable.order));
    res.json(skills);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch skills");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/portfolio/knowledge", async (req, res) => {
  try {
    const [profile] = await db.select().from(profileTable).limit(1);
    const projects = await db.select().from(projectsTable).orderBy(asc(projectsTable.order));
    const certificates = await db.select().from(certificatesTable).orderBy(asc(certificatesTable.order));
    const experience = await db.select().from(experienceTable).orderBy(asc(experienceTable.order));
    const achievements = await db.select().from(achievementsTable).orderBy(asc(achievementsTable.order));
    const skills = await db.select().from(skillsTable).orderBy(asc(skillsTable.order));

    const knowledge = {
      profile: profile ?? null,
      projects: projects.map((p) => ({
        title: p.title,
        subtitle: p.subtitle,
        overview: p.overview,
        techStack: p.techStack,
        features: p.features,
        githubUrl: p.githubUrl,
        demoUrl: p.demoUrl,
        status: p.status,
        category: p.category,
      })),
      certificates: certificates.map((c) => ({
        title: c.title,
        issuer: c.issuer,
        issueDate: c.issueDate,
        category: c.category,
        credentialUrl: c.credentialUrl,
      })),
      experience: experience.map((e) => ({
        company: e.company,
        role: e.role,
        duration: e.duration,
        status: e.status,
        responsibilities: e.responsibilities,
        technologies: e.technologies,
      })),
      achievements: achievements.map((a) => ({
        title: a.title,
        description: a.description,
        date: a.date,
        category: a.category,
      })),
      skills: skills.map((s) => ({
        category: s.category,
        items: s.items,
      })),
      generatedAt: new Date().toISOString(),
    };

    res.json(knowledge);
  } catch (err) {
    req.log.error({ err }, "Failed to generate knowledge");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
