const asyncHandler = require('express-async-handler');
const user = require('../schema/userSchema');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// registering new user API
const registerUser = asyncHandler(async (req, res) => {
    const { username, email, password } = req.body;
    // Check if the user entered all the information required
    if (!username || !email || !password) {
        res.status(400);
        throw new Error("Please enter all the user information")
    }
    // check if the inforamtion has been already existed
    const usernameAlreadyExist = await user.findOne({ username });
    const useremailAlreadyExist = await user.findOne({ email });
    if (usernameAlreadyExist || useremailAlreadyExist) {
        res.status(400);
        throw new Error("This user alrerady exists");
    }
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)
    const newUser = await user.create({
        username,
        email,
        password: hashedPassword
    });
    if (newUser) {
        res.status(201).json({ _id: newUser.id, email: newUser.email });
    } else {
        res.status(400);
        throw new Error("User information is not valid");
    }
});
// login API
const loginUser = asyncHandler(async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        res.status(400);
        throw new Error("Please enter the username and the password");
    }
    const userLoggin = await user.findOne({ username });
    console.log(`this is user: ${userLoggin}`);
    // compare the input password with hashed password stored in the DB
    if (userLoggin && await bcrypt.compare(password, userLoggin.password)) {
        // If the username and password are matched return:
        const accessToken = jwt.sign({
            user: {
                username: userLoggin.username,
                id: userLoggin.id,
            },
        },
        process.env.ACCESS_TOKEN_SECRET,
        { expiresIn: "30m" }
        );
        res.status(200).json({ accessToken });
    } else {
        // if there is no username and passowrd matches return:
        res.status(404);
        throw new Error("username or password is not valid");
    }
});

// Access user API
// Private access to the user
// ValidateToken used
const currentUser = asyncHandler(async(req, res) => {
    res.json(req.user);
});

module.exports = { registerUser, loginUser, currentUser };