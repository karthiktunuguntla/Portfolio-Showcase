import { Router } from "express";
import crypto from "crypto";

const router = Router();

function timingSafeCompare(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) {
    // Still do a comparison to prevent timing attacks on length
    crypto.timingSafeEqual(bufA, Buffer.alloc(bufA.length));
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

router.post("/auth/login", (req, res) => {
  const { password } = req.body as { password?: string };

  const adminPassword = process.env.ADMIN_PASSWORD;

  console.log("ADMIN_PASSWORD exists:", !!adminPassword);
  console.log("ADMIN_PASSWORD value:", adminPassword);
  console.log("Entered password:", password);
  if (!adminPassword) {
    req.log.error("ADMIN_PASSWORD environment variable not set");
    res.status(500).json({ error: "Server configuration error" });
    return;
  }

  if (!password || !timingSafeCompare(password, adminPassword)) {
    res.status(401).json({ error: "Invalid password" });
    return;
  }

  req.session.isAdmin = true;
  req.session.save((err) => {
    if (err) {
      req.log.error({ err }, "Failed to save session");
      res.status(500).json({ error: "Session error" });
      return;
    }
    res.json({ success: true });
  });
});

router.post("/auth/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      req.log.error({ err }, "Failed to destroy session");
    }
    res.clearCookie("connect.sid");
    res.json({ success: true });
  });
});

router.get("/auth/me", (req, res) => {
  res.json({ isAdmin: req.session?.isAdmin === true });
});

export default router;
