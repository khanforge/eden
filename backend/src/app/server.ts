import app from "./app.js"
import { config } from "../config/index.js"
import { connectDatabase } from "@infra/database/database.js"

async function server(): Promise<void>{
    await connectDatabase();

    app.listen(config.app.port, () => {
        console.log(`server is running 🏃 on port ${config.app.port} ${config.app.api_prefix}`)
    })
}
server()
