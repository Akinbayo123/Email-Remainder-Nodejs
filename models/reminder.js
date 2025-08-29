import { render } from "ejs";
import mongoose from "mongoose";
const reminderSchema = new mongoose.Schema({
    email: {
        type: String,
        required: [true, "Email is required"],
        trim: true,
        match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"], // regex validation
    },
    message: {
        type: String,
        required: [true, "Message is required"],
        trim: true,
        minlength: [5, "Message must be at least 5 characters long"],
    },
    scheduledTime: {
        type: Date,
        required: true,
        validate: {
            validator: function(value) {
                // only enforce when creating
                return this.isNew ? value > new Date() : true;
            },
            message: 'Scheduled time must be in the future'
        }
    },

    sent: {
        type: Boolean,
        default: false,
    },
})


export const Reminder = mongoose.model("Reminder", reminderSchema)