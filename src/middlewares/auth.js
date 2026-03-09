import jwt from "jsonwebtoken"

const secret = "tokenJitterbit"

export function authMiddleware(req, res, next) {
    const authHeader = req.headers.authorization

    if (!authHeader) {
        return res.status(401).json({
            message: "Token não fornecido"
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        jwt.verify(token, secret);

        return next();

    } catch {
        return res.status(401).json({
            message: "Token inválido"
        });
    }
}
