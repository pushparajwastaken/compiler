import express from "express";
import { createClient } from "redis";
const app = express();
app.use(express.json());
const client = createClient();
client.connect();
app.post("/submission", (req, res) => {
  const userId = req.body.userId;
  const questionId = req.body.questionId;

  const code = req.body.code;
  const language = req.body.language;
  //put entry in database

  client.lPush(
    "Problems",
    JSON.stringify({ userId, questionId, code, language }),
  );
  res.json({
    message: "Processing",
  });
});
app.get("/submission/:id", (req, res) => {});
app.listen(3000, () => {
  console.log("Connected");
});
