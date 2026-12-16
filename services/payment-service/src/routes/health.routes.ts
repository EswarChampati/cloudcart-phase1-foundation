import { Router } from "express";
import mongoose from "mongoose";

const router = Router();

router.get("/live", (_req, res) => {
  res.status(200).json({
    success: true,
    status: "alive"
  });
});

router.get("/ready", (_req, res) => {
  const isConnected =
    mongoose.connection.readyState === 1;

  res.status(isConnected ? 200 : 503).json({
    success: isConnected,
    status: isConnected ? "ready" : "not-ready",
    database: isConnected ? "connected" : "disconnected"
  });
});

export default router;