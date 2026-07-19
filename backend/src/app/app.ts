import express, { type Express } from "express"
import healthRoute from "../modules/healh/index.js";
import EmployeeRouter from "../modules/employee/routes/employee.routes.js";
import { config  } from "../config/env.js"; 
import { errorMiddelware } from "../common/middleware/error.middleware.js";
import authRouter from "../modules/auth/routes/index.js";
import PermissionRouter from "../modules/permission/routes/index.js"
import GroupRouter from "../modules/Group/routes/index.js";
import DashboardRouter from "../modules/dashboard/routes/index.js";
import cors from "cors"
import morgan from "morgan";


const app: Express = express()

const allowedOrigins = [
  "http://localhost:3000",
  "https://eden-b26l.vercel.app",
];

app.use(morgan("dev"));

// cors handling
app.use(cors({
    origin: allowedOrigins,
    credentials: true
}))

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/health", healthRoute);

// employee routes
console.log(`employee routes loaded ${config.app.api_prefix}/employee`);
app.use(`${config.app.api_prefix}/employee`, EmployeeRouter);

// auth routes
console.log(`auth routes loaded ${config.app.api_prefix}/auth`);
app.use(`${config.app.api_prefix}/auth`, authRouter);

// permission routes
console.log(`permission routes loaded ${config.app.api_prefix}/permissions`)
app.use(`${config.app.api_prefix}/permissions`, PermissionRouter)

// group routes
console.log(`permission routes loaded ${config.app.api_prefix}/groups`)
app.use(`${config.app.api_prefix}/groups`, GroupRouter)

// dashboard routes
app.use(`${config.app.api_prefix}/dashboard`, DashboardRouter)

// middleware
app.use(errorMiddelware);


export default app; 