import { Router, Request, Response } from "express";

import {
  startActor,
  getRunStatus,
  getRunResult,
  listRuns,
} from "../tools/apifyTools";

import { checkAuth } from "../middleware/auth";

console.log("Apify routes loaded");

const router = Router();

router.post(
  "/run-actor",
  checkAuth,
  async (req: Request, res: Response) => {
    try {
      const { actorId, input } = req.body;

      if (!actorId) {
        return res.status(400).json({
          success: false,
          message: "actorId is required",
        });
      }

      const result = await startActor(
        String(actorId),
        input || {}
      );

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message: "Actor execution failed",
        error:
          error instanceof Error
            ? error.message
            : "Unknown error",
        timestamp: new Date().toISOString(),
      });
    }
  }
);

router.get(
  "/run-status/:runId",
  checkAuth,
  async (req: Request, res: Response) => {
    try {
      const { runId } = req.params;

      const result = await getRunStatus(
        String(runId)
      );

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message: "Failed to fetch run status",
        error:
          error instanceof Error
            ? error.message
            : "Unknown error",
        timestamp: new Date().toISOString(),
      });
    }
  }
);

router.get(
  "/run-result/:datasetId",
  checkAuth,
  async (req: Request, res: Response) => {
    try {
      const { datasetId } = req.params;

      const result = await getRunResult(
        String(datasetId)
      );

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message: "Failed to fetch dataset results",
        error:
          error instanceof Error
            ? error.message
            : "Unknown error",
        timestamp: new Date().toISOString(),
      });
    }
  }
);

router.get(
  "/list-runs",
  checkAuth,
  async (req: Request, res: Response) => {
    try {
      const result = await listRuns();

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message: "Failed to fetch runs",
        error:
          error instanceof Error
            ? error.message
            : "Unknown error",
        timestamp: new Date().toISOString(),
      });
    }
  }
);

export default router;