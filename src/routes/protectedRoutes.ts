import { Router, Request, Response } from "express";

import { checkAuth } from "../middleware/auth";

const router = Router();

router.get(
  "/secret",
  checkAuth,
  (req: Request, res: Response) => {
    res.json({
      message: "Protected route accessed successfully!",
    });
  }
);

export default router;