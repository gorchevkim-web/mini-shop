import express from "express";
import cors from "cors";
import productsRouter from "./routes/products";
import { errorHandler, notFound } from "./middleware/errorHandler";

const app = express();

app.disable("x-powered-by"); // do not tell strangers which software we run
app.use(cors({ origin: process.env.CLIENT_ORIGIN ?? "http://localhost:5173" }));
app.use(express.json({ limit: "10kb" })); // refuse huge request bodies

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});
app.get("/api/hello", (_req, res) => {
  res.json({ message: "Hello from the Mini Shop API" });
});

app.use("/api/products", productsRouter);

// These two must stay LAST
app.use(notFound);
app.use(errorHandler);

export default app;
