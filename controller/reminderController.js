import { Reminder } from "../models/reminder.js";

const Home = (req, res) => {
    res.render("index", {
        title: "Email Reminder App",
        currentPage: "home",
    });
}

const About = (req, res) => {
    res.render("about", {
        title: "About - Email Reminder App",
        currentPage: "about",
    });
}
const Schedule = (req, res) => {
    const { success, error } = req.query;
    res.render("schedule", {
        title: "Schedule Reminder",
        success: success === "true",
        error: error === "true",

        currentPage: "schedule"
    });
};

const createReminder = async(req, res) => {
    const { email, message, datetime } = req.body;
    try {
        const reminder = new Reminder({
            email,
            message,
            scheduledTime: new Date(datetime),
        });

        await reminder.save();
        res.redirect("/schedule?success=true");
    } catch (error) {
        if (error.name === "ValidationError") {
            // Collect mongoose validation errors
            const errors = Object.values(error.errors).map((err) => err.message);
            console.log(errors)
            return res.status(400).render("schedule", {
                title: "Schedule Reminder",
                currentPage: "schedule",
                errors,
                email, // ✅ keep user input in form
                message,
                datetime
            });
        }
        res.redirect("/schedule?error=true");
    }
};


const Reminders = async(req, res) => {
    try {
        const reminders = await Reminder.find().sort({ scheduledTime: 1 });
        res.render("reminders", {
            reminders,
            title: "My Reminders",
            currentPage: "reminders",
        });
    } catch (error) {
        res.redirect("/?error=true");
    }
}

export { Home, About, Schedule, createReminder, Reminders }