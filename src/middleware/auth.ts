import { Request, Response, NextFunction } from "express";

export function checkAuth(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const apiKey = req.headers["x-api-key"];

  console.log("Header API Key:", apiKey);
  console.log("ENV API Key:", process.env.API_KEY);

  if (String(apiKey) !== String(process.env.API_KEY)) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }

  next();
}