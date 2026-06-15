const User = require("../models/userModel");
const bcrypt = require("bcryptjs");

const createUser = async (data) => {
    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = new User({
        name: data.name,
        email: data.email,
        password: hashedPassword
    });

    return await user.save();
};

const getUsers = async () => {
    return await User.find();
};

const isEmailExist = async (email) => {
    return Boolean(await User.exists({ email }));
};

module.exports = { createUser, getUsers, isEmailExist };