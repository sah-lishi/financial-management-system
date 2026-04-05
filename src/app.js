import express from "express"
import _config from "./config/index.js"
import cookieParser from "cookie-parser"
import authRouter from "./routes/auth.routes.js"
import dashboardRouter from "./routes/dashboard.routes.js"
import swaggerUi from "swagger-ui-express"
import swaggerSpec from "./config/swagger.js"
import recordRouter from "./routes/record.routes.js"
import userRouter from "./routes/user.routes.js"

const app = express()

app.use(express.json())
app.use(cookieParser())
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1/auth", authRouter)
app.use("/api/v1/records", recordRouter)
app.use("/api/v1/dashboard", dashboardRouter)
app.use("/api/v1/users", userRouter)
app.use("/api/v1/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
    swaggerOptions: {
        withCredentials: true
    }
}))

app.use((err, req, res, next) => {
    return res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || "Internal server error",
        stack: _config.node_env === "production" ? undefined : err.stack
    })
})

export default app