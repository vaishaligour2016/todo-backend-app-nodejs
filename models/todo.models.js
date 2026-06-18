import mongoose from "mongoose";


const toDoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        default: "",
    },
    isCompleted: {
        type: Boolean,
        default: false
    },
    isCompleted222: {
        type: Boolean,
        default: false
    },
}, { timestamps: true })

export default mongoose.model("ToDo", toDoSchema)