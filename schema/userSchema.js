const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "Please enter user name"]
    },
    email: {
        type: String,
        required: [true, "Please enter user email"],
        unique: [true, "This email has already been used"]
    },
    password: {
        type: String,
        required: [true, "Please enter user password"]
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("User", userSchema);