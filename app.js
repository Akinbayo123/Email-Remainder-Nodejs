import dotenv from "dotenv"
import express from "express"
import mongoose from "mongoose"
import path from "path"
import cron from "node-cron"
import nodemailer from "nodemailer"
import expressLayouts from "express-ejs-layouts"
import { connectDB } from "./config/db.js"
import { fileURLToPath } from "url";
import { Reminder } from "./models/reminder.js"
import transporter from "./config/mailer.js"
import router from "./routes/reminderRoute.js"

const __filename = fileURLToPath(
    import.meta.url);
const __dirname = path.dirname(__filename);
//Express Instance
const app = express()
    //Middleware
app.use(express.urlencoded({ extended: true }))
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(expressLayouts)
app.set("layout", "layout")
dotenv.config()



//Routes
app.use("/", router)

// app.get('/delete', async(req, res) => {
//     try {
//         await Reminder.deleteMany({}); // deletes all documents
//         res.send("All reminders deleted");
//     } catch (error) {
//         console.error(error);
//         res.status(500).send("Error deleting reminders");
//     }
// });


// Cron job to check and send reminders
cron.schedule("* * * * *", async() => {
    try {
        const now = new Date();
        const reminders = await Reminder.find({
            scheduledTime: { $lte: now },
            sent: false,
        });

        for (const reminder of reminders) {
            await transporter.sendMail({
                from: process.env.EMAIL_USER,
                to: reminder.email,
                subject: "Reminder",
                text: reminder.message,
            });

            reminder.sent = true;
            await reminder.save();
        }
    } catch (error) {
        console.log("Error sending reminders:", error);
    }
});

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})

//DB Connection
await connectDB()