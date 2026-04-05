import dotenv from "dotenv"
import _config from "./config/index.js"
import app from "./app.js"
import connectToDB from "./db/db_connect.js"

dotenv.config()

connectToDB().then(() => {
    app.listen(_config.port, () => console.log(`Server is running on port ${_config.port}`))
}).catch((err) => console.log(`Database connection failed: ${err}`))