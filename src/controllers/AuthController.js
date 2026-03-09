import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { User } from "../models/User.js";


const secret = "tokenJitterbit"

class AuthController {
    async register(req, res) {
        try {
            const { email, password } = req.body;

            const hash = await bcrypt.hash(password, 6);

            const user = await User.create({
                email,
                password: hash
            });

            return res.status(201).json(user);

        } catch (error) {

            console.log(error)

            return res.status(400).json({
                message: "Erro ao registrar usuário"
            });
        }
    }

    async login(req, res) {

        try {
            const { email, password } = req.body;

            const user = await User.findOne({ email });

            if (!user) {
                return res.status(401).json({ message: "Usuário não encontrado" });
            }

            const validPassword = await bcrypt.compare(password, user.password);

            if (!validPassword) {
                return res.status(401).json({ message: "Senha inválida" });
            }

            const token = jwt.sign(
                { id: user._id },
                secret,
                { expiresIn: "1d" }
            );

            return res.json({ token });
        } catch (error) {
            return res.status(500).json({
                message: "Erro ao realizar login",
                error: error.message
            });
        }
    }
}


export default new AuthController()


