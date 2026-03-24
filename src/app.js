import express from "express";
import { db } from "./config/index.js";
import { errorHandler } from "./middleware/index.js";
import { v1Router } from "./router/index.js";

const app = express();

app.use(express.json({ limit: "1gb" }));
app.use(express.urlencoded({ extended: false, limit: "1gb" }));

db();

app.get("/", (req, res) => {
  res.send("Welcome to my eccommerce");
});

app.use("/api/v1", v1Router)

app.get((req, res) => {
  res.status(404).send("Not Found");
})

// app.use(errorHandler);

export default app;
