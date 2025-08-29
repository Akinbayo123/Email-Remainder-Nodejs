import express from "express"
import { About, createReminder, Home, Reminders, Schedule } from "../controller/reminderController.js";
const router = express.Router()

router.get("/", Home);

router.get("/about", About);

router.get("/schedule", Schedule);

router.post("/schedule", createReminder);

router.get("/reminders", Reminders);

export default router