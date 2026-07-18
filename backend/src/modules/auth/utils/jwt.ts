import jwt from "jsonwebtoken"
import { config } from "../../../config/env.js";
import type { SignOptions } from "jsonwebtoken";

export function generateAccessToken(payload: object): string {
    return jwt.sign(
        payload,
        config.jwt.secret,
        {
            expiresIn: config.jwt.expiresIn as SignOptions["expiresIn"]
        }
    );
}

export function verifyAccessToken(token: string) {
    return jwt.verify(token, config.jwt.secret);
}