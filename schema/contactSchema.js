const mongoose = require('mongoose');

const addressSchema = new mongoose.Schema({
    street: String,
    city: String,
    zipcode: {
        type: Number,
        min: 10000,
        max: 99999
    }
})

const contactSchema = {
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "User",
    },
    name: {
        type: String,
        require: [true, "Please Add the Contact Name"],
        minLength: 4,
        maxLength: 16
    },
    phoneNumber: {
        type: Number,
        required: [true,"PLease Add the Contact Number"],
        min: 1000000000,
        max: 1599999999,
    },
    email: {
        type: String,
        required:[true, "Please Add The Contact Email"],
        minLength: 6,
        maxLength:16
    },
    age: {
        type: Number,
        min: 16,
        max: 60
    },
    address: addressSchema,
    hobbies: [String],
}

module.exports = mongoose.model("contact", contactSchema);