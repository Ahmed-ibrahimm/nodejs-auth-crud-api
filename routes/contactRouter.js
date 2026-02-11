const express = require('express');
const router = express.Router();
const {getAllContacts, getContact, postContact, deleteContact, putContact } = require('../controllers/contactsControllers');
const validateToken = require('../middlewares/validateToken');

// use the validate token to verify each contact with its user_id
router.use(validateToken);
router.route('/').get(getAllContacts);
router.route('/:id').get(getContact).post(postContact).delete(deleteContact);
router.put('/:id', putContact)

module.exports = router;