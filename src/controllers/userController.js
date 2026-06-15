const userService = require("../services/userService");

const createUser = async (req, res) => {
    try {

        const emailExists = await userService.isEmailExist(req.body.email);

        if (emailExists) {
            return res.status(409).json({
                error: "Email already exists"
            });
        }


        const user = await userService.createUser(req.body);
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const getUsers = async (req, res) => {
    const users = await userService.getUsers();
    res.json(users);
};

module.exports = { createUser, getUsers };