import express from "express";
import Course from "../models/Course.js";

const router = express.Router();

router.get("/", async (req, res) => {
  res.json(await Course.find());
});

router.get("/:id", async (req, res) => {
  res.json(await Course.findById(req.params.id));
});

export default router;
