import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import User from "./models/User";

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/userdb");

app.get("/users", async (_, res) => {
  res.json(await User.find());
});

app.post("/users", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.json(user);
});

app.put("/users/:id", async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(user);
});

app.listen(4000, () =>
  console.log("Server running on http://localhost:4000")
);
