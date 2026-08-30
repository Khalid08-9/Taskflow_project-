const authService = require('../services/authService');

const register = async (req, res, next) => {
    try {
        const user = await authService.registerUser(req.body);

        res.status(201).json({
            message: 'User registered successfully',
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });
    } catch (error) {
        next(error);
    }
};

const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const result = await authService.loginUser(
            email,
            password
        );

        res.json({
            message: 'Login successful',
            token: result.token,
            user: {
                id: result.user._id,
                name: result.user.name,
                email: result.user.email
            }
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    register,
    login
};