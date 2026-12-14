import express from "express";
import cors from "cors";

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});
app.get("/api/hello", (_req, res) => {
  res.json({ message: "Hello from the Mini Shop API" });
});
app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});