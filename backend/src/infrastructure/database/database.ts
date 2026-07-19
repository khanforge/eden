import mongoose from "mongoose"
import { config } from "../../config/env.js"

export async function connectDatabase():Promise<void> {
    try {
        await mongoose.connect(config.mongo.uri);
        console.log(`Connected to mongo ${config.mongo.uri} 🏃`)
    } catch (e) {
        console.error(`Could not connect database ${e} 😭`);
    }
}