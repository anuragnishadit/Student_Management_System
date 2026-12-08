const mongoose = require("mongoose");
const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        phone: { type: Number, required: true },
        password: { type: String, required: true },
        image: { type: String, default: "" }
    },
    { timestamps: true }
);
module.exports = mongoose.model("Signup",
    userSchema);