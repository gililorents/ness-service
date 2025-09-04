import { NextFunction, Response, Request } from "express";
const jwt = require('jsonwebtoken')

export const authenticateJWT = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
    try {
        const authHeader = req.header('authorization');
        if (!authHeader) {
            return res.status(401).json({ error: "Authorization header missing" });
        }
        const token = authHeader.split(' ')[1];
        try {
            const jwtData = await verifyToken(token, process.env.SECRET_STRING || '');
            res.locals.userId = jwtData._id;

            next();
        } catch (err) {
            return res.status(401).json({ error: "Invalid token" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};
//אימות JWT
const verifyToken = (token: string, secret: string): Promise<any> => {
    return new Promise((resolve, reject) => {//פענוח של הTOKEN
        jwt.verify(token, secret, (err: Error | null, decoded: string) => {
            if (err) {
                reject(err);
            } else {
                resolve(decoded);
            }
        });
    });
}