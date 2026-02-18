import express from "express";
import puppeteer from "puppeteer";
import Student from "../models/Student.js";
import Course from "../models/Course.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

router.get("/:id", auth, async (req, res) => {
  const student = await Student.findById(req.user.id);
  const course = await Course.findById(req.params.id);

  const html = `
  <h1 style="text-align:center">Certificate</h1>
  <h2 style="text-align:center">${student.fullName}</h2>
  <p style="text-align:center">Completed: ${course.title}</p>
  `;

  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setContent(html);

  const pdf = await page.pdf();
  await browser.close();

  res.set({ "Content-Type": "application/pdf" });
  res.send(pdf);
});

export default router;
