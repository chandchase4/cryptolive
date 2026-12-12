import express from "express";
import cors from "cors";
import mongoose from "mongoose";

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "CryptoLive API"
  });
});

app.post("/api/test/db", async (req, res) => {
  try {
    const collection = mongoose.connection.collection("tests");

    const result = await collection.insertOne({
      message: "CryptoLive database test",
      createdAt: new Date()
    });

    const document = await collection.findOne({
      _id: result.insertedId
    });

    res.json(document);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Database test failed"
    });
  }
});

export default app;
