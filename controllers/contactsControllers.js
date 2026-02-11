// import asyncHandler to help express cathch errors
// import the contactsSchema file to interact with the database
const asyncHandler = require('express-async-handler');
const contact = require('../schema/contactSchema');

// Access to all contacts registered
// Private access with validateToken
const getAllContacts = asyncHandler(async (req, res) => {
    const newContact = await contact.find({user_id: req.user.id});
    res.status(200).json(newContact);
});

// Access to one contact
// Private access with validateToken
const getContact = asyncHandler(async (req, res) => {
    const newContact = await contact.findById(req.params.id);
    console.log(req.params.id);
    if (!newContact) {
        res.status(404);
        throw Error("There is no contact with this id:", req.params.id);
    }
    res.status(200).json(newContact);
});

// Post a contact
// Private access with validateToken
const postContact = asyncHandler(async (req, res) => {
    try {
        // catching the data from the body of the request
        const { name, phoneNumber, email, age, address, hobbies } = req.body;
        // create new contact with these catched data
        // by creating the new contact, we will use the requset user id and add it as a user id 
        // the user id will indicate this contact to be appeared when the user with the validate token tries to get the contact that has the user_id belonged to him
        const newContact = await contact.create({
            name,
            phoneNumber,
            email,
            age,
            address,
            hobbies,
            user_id: req.user.id
        })
        // responsing with the new contact created
        res.status(201).json(newContact);
    } catch (e) {
        return res.status(500).json({error: e.message});
    }
});

// Update a contact
// Private access with validateToken
const putContact = asyncHandler(async (req, res) => {
    // finding the wanted contact by id
    const contactOne = await contact.findById(req.params.id)
    // if we didnot find a contact with this id, then:
    if (!contactOne) {
        res.status(404);
        throw Error("There is no contact mathes this id:", req.params.id)
    }
    // check if the user has the access by having the validate token or not to this contact
    if (contactOne.user_id.toString() !== req.user.id) {
        res.status(403)
        throw new Error("this user doesnot have the access to update another contact")
    }
    // if we find the contact, update the contact with the new data catched from the body
    const updatedContact = await contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new: true}
    );
    // return the contact with the updated data
    res.status(200).json(updatedContact);
});

// Delete a contact
// Private access with validateToken
const deleteContact = asyncHandler(async (req, res) => {
    // catching the contact by id
    const contactOne = await contact.findById(req.params.id)
    // if we didnot find the contact, then:
    if (!contactOne) {
        res.status(404);
        throw Error("There is no contact mathes this id:", req.params.id)
    }
    // check if the user has the access by having the validate token or not to this contact
    if (contactOne.user_id.toString() !== req.user.id) {
        res.status(403)
        throw new Error("this user doesnot have the access to delete another contact")
    }
    // if we find the contact, delete it and return the delted contact
    await contactOne.deleteOne();
    res.status(200).json(contactOne);
});

// export all these controllers
module.exports = {
    getAllContacts,
    getContact,
    postContact,
    putContact,
    deleteContact
};
