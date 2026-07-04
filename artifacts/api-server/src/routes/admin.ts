import { Router } from "express";
import { db } from "@workspace/db";
import {
  profileTable,
  projectsTable,
  certificatesTable,
  experienceTable,
  achievementsTable,
  skillsTable,
  settingsTable,
  insertProfileSchema,
  insertProjectSchema,
  insertCertificateSchema,
  insertExperienceSchema,
  insertAchievementSchema,
  insertSkillSchema,
  insertSettingSchema,
} from "@workspace/db/schema";
import { requireAdmin } from "../middlewares/requireAdmin";
import { eq } from "drizzle-orm";

const router = Router();
router.use(requireAdmin);

// ── Profile ──────────────────────────────────────────
router.get("/admin/profile", async (req, res) => {
  try {
    let [profile] = await db.select().from(profileTable).limit(1);
    if (!profile) {
      // Auto-create default profile
      [profile] = await db.insert(profileTable).values({}).returning();
    }
    res.json(profile);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch profile");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/admin/profile", async (req, res) => {
  try {
    const data = insertProfileSchema.partial().parse(req.body);
    const [existing] = await db.select().from(profileTable).limit(1);

    let profile;
    if (existing) {
      [profile] = await db
        .update(profileTable)
        .set({ ...data, updatedAt: new Date() })
        .where(eq(profileTable.id, existing.id))
        .returning();
    } else {
      [profile] = await db.insert(profileTable).values(data).returning();
    }
    res.json(profile);
  } catch (err) {
    req.log.error({ err }, "Failed to update profile");
    res.status(500).json({ error: "Internal server error" });
  }
});

// ── Projects ──────────────────────────────────────────
router.get("/admin/projects", async (req, res) => {
  try {
    const projects = await db.select().from(projectsTable);
    res.json(projects);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch projects");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/admin/projects", async (req, res) => {
  try {
    const data = insertProjectSchema.parse(req.body);
    const [project] = await db.insert(projectsTable).values(data).returning();
    res.status(201).json(project);
  } catch (err) {
    req.log.error({ err }, "Failed to create project");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/admin/projects/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const data = insertProjectSchema.partial().parse(req.body);
    const [project] = await db
      .update(projectsTable)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(projectsTable.id, id))
      .returning();
    if (!project) { res.status(404).json({ error: "Not found" }); return; }
    res.json(project);
  } catch (err) {
    req.log.error({ err }, "Failed to update project");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/admin/projects/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    await db.delete(projectsTable).where(eq(projectsTable.id, id));
    res.json({ success: true });
  } catch (err) {
    req.log.error({ err }, "Failed to delete project");
    res.status(500).json({ error: "Internal server error" });
  }
});

// ── Certificates ──────────────────────────────────────
router.get("/admin/certificates", async (req, res) => {
  try {
    const certs = await db.select().from(certificatesTable);
    res.json(certs);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch certificates");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/admin/certificates", async (req, res) => {
  try {
    const data = insertCertificateSchema.parse(req.body);
    const [cert] = await db.insert(certificatesTable).values(data).returning();
    res.status(201).json(cert);
  } catch (err) {
    req.log.error({ err }, "Failed to create certificate");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/admin/certificates/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const data = insertCertificateSchema.partial().parse(req.body);
    const [cert] = await db
      .update(certificatesTable)
      .set(data)
      .where(eq(certificatesTable.id, id))
      .returning();
    if (!cert) { res.status(404).json({ error: "Not found" }); return; }
    res.json(cert);
  } catch (err) {
    req.log.error({ err }, "Failed to update certificate");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/admin/certificates/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    await db.delete(certificatesTable).where(eq(certificatesTable.id, id));
    res.json({ success: true });
  } catch (err) {
    req.log.error({ err }, "Failed to delete certificate");
    res.status(500).json({ error: "Internal server error" });
  }
});

// ── Experience ─────────────────────────────────────────
router.get("/admin/experience", async (req, res) => {
  try {
    const exp = await db.select().from(experienceTable);
    res.json(exp);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch experience");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/admin/experience", async (req, res) => {
  try {
    const data = insertExperienceSchema.parse(req.body);
    const [exp] = await db.insert(experienceTable).values(data).returning();
    res.status(201).json(exp);
  } catch (err) {
    req.log.error({ err }, "Failed to create experience");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/admin/experience/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const data = insertExperienceSchema.partial().parse(req.body);
    const [exp] = await db
      .update(experienceTable)
      .set(data)
      .where(eq(experienceTable.id, id))
      .returning();
    if (!exp) { res.status(404).json({ error: "Not found" }); return; }
    res.json(exp);
  } catch (err) {
    req.log.error({ err }, "Failed to update experience");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/admin/experience/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    await db.delete(experienceTable).where(eq(experienceTable.id, id));
    res.json({ success: true });
  } catch (err) {
    req.log.error({ err }, "Failed to delete experience");
    res.status(500).json({ error: "Internal server error" });
  }
});

// ── Achievements ──────────────────────────────────────
router.get("/admin/achievements", async (req, res) => {
  try {
    const items = await db.select().from(achievementsTable);
    res.json(items);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch achievements");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/admin/achievements", async (req, res) => {
  try {
    const data = insertAchievementSchema.parse(req.body);
    const [item] = await db.insert(achievementsTable).values(data).returning();
    res.status(201).json(item);
  } catch (err) {
    req.log.error({ err }, "Failed to create achievement");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/admin/achievements/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const data = insertAchievementSchema.partial().parse(req.body);
    const [item] = await db
      .update(achievementsTable)
      .set(data)
      .where(eq(achievementsTable.id, id))
      .returning();
    if (!item) { res.status(404).json({ error: "Not found" }); return; }
    res.json(item);
  } catch (err) {
    req.log.error({ err }, "Failed to update achievement");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/admin/achievements/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    await db.delete(achievementsTable).where(eq(achievementsTable.id, id));
    res.json({ success: true });
  } catch (err) {
    req.log.error({ err }, "Failed to delete achievement");
    res.status(500).json({ error: "Internal server error" });
  }
});

// ── Skills ─────────────────────────────────────────────
router.get("/admin/skills", async (req, res) => {
  try {
    const skills = await db.select().from(skillsTable);
    res.json(skills);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch skills");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/admin/skills", async (req, res) => {
  try {
    const data = insertSkillSchema.parse(req.body);
    const [skill] = await db.insert(skillsTable).values(data).returning();
    res.status(201).json(skill);
  } catch (err) {
    req.log.error({ err }, "Failed to create skill category");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/admin/skills/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const data = insertSkillSchema.partial().parse(req.body);
    const [skill] = await db
      .update(skillsTable)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(skillsTable.id, id))
      .returning();
    if (!skill) { res.status(404).json({ error: "Not found" }); return; }
    res.json(skill);
  } catch (err) {
    req.log.error({ err }, "Failed to update skill");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/admin/skills/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    await db.delete(skillsTable).where(eq(skillsTable.id, id));
    res.json({ success: true });
  } catch (err) {
    req.log.error({ err }, "Failed to delete skill category");
    res.status(500).json({ error: "Internal server error" });
  }
});

// ── Settings ───────────────────────────────────────────
router.get("/admin/settings", async (req, res) => {
  try {
    const settings = await db.select().from(settingsTable);
    const map = Object.fromEntries(settings.map((s) => [s.key, s.value]));
    res.json(map);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch settings");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/admin/settings", async (req, res) => {
  try {
    const updates = req.body as Record<string, string>;
    for (const [key, value] of Object.entries(updates)) {
      await db
        .insert(settingsTable)
        .values({ key, value: String(value) })
        .onConflictDoUpdate({
          target: settingsTable.key,
          set: { value: String(value), updatedAt: new Date() },
        });
    }
    res.json({ success: true });
  } catch (err) {
    req.log.error({ err }, "Failed to update settings");
    res.status(500).json({ error: "Internal server error" });
  }
});

// ── Upload URL ─────────────────────────────────────────
router.post("/admin/upload-url", async (req, res) => {
  try {
    const { name, size, contentType } = req.body as {
      name?: string;
      size?: number;
      contentType?: string;
    };

    if (!name || !contentType) {
      res.status(400).json({ error: "name and contentType are required" });
      return;
    }

    const { ObjectStorageService } = await import("../lib/objectStorage");
    const storage = new ObjectStorageService();
    const uploadURL = await storage.getObjectEntityUploadURL();

    res.json({ uploadURL, objectPath: uploadURL.split("?")[0].split("/o/")[1]?.replace(/%2F/g, "/") || "" });
  } catch (err) {
    req.log.error({ err }, "Failed to generate upload URL");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
