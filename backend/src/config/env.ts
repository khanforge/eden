import dotenv from "dotenv";

dotenv.config();

interface EnvironmentConfig {
    app: {
        nodeEnv: string;
        port: number;
        api_prefix: string;
    };
    mongo: {
        uri: string;
    };
    jwt: {
        secret: string;
        expiresIn: string;
    }
}

export const config: EnvironmentConfig = {
    app: {
        nodeEnv: process.env.NODE_ENV || "development",
        port: Number(process.env.PORT) || 5000,
        api_prefix: process.env.API_PREFIX || "api/v1",
    },

    mongo: {
        uri: process.env.MONGO_URI ?? ""
    },

    jwt: {
        secret: process.env.JWT_SECRET || "thissecret",
        expiresIn: process.env.JWT_EXPIRES_IN || "1d",
    }
}