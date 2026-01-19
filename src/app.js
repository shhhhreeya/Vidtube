import express from "express"
import cors from "cors"

const app = express()

//middleware, cors is one such middleware(checks what should be allowed and what not)
app.use(
    cors({
        origin: process.env.CORS_ORIGIN,
        credentials: true
    })
)

//common middleware
app.use(express.json({limit: "16kb"})) //limit for only 16kb of json data
app.use(express.urlencoded({extended: true, limit: "16kb"}))
app.use(express.static("public"))

export { app }