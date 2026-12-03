import mongoose from "mongoose";

const collegeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength: 3,
    },

    age: {
        type: Number,
        required: true,
    },

    email: {
        type: String,
        required: true,
        unique: true,
    },

    role: {
        type: String,
        required: true,
        enum: ["Student", "Faculty"],
    }
});

const College = mongoose.model("College", collegeSchema);

export default College;