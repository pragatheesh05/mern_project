const authService = require("../services/auth.service")

const AuthService = new authService()
class AuthControlller {

    register = async (req, res) => {
        try {
            const user = await AuthService.registerUser(req.body);
            res.status(201).json({
                message: "User registered successfully",
                data:user
            });
        } catch (err) {
            res.status(400).json({ message: err.message });
        }
    }

    login = async (req, res) => {
        try {
            const data = await AuthService.loginUser(req.body);
            res.json({
                message: "Login successful",
                data: data
            });
        } catch (err) {
            res.status(401).json({ message: err.message });
        }
    }
}

module.exports = AuthControlller