import express from "express";
import dotenv from "dotenv";

import healthRoutes from "./routes/healthRoutes";
import protectedRoutes from "./routes/protectedRoutes";
import apifyRoutes from "./routes/apifyRoutes";

dotenv.config();

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

app.use("/", healthRoutes);
app.use("/", protectedRoutes);
app.use("/", apifyRoutes);

console.log("All routes registered");

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});