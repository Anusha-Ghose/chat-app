import cors from "cors";
import cookieParser from "cookie-parser";
import express from "express";
import dotenv from "dotenv";

import path from "path";

import { connectDB } from "./src/lib/db.js";
import authRoutes from "./src/routes/auth.route.js";
import messageRoutes from "./src/routes/message.route.js";
import {app,server} from "./src/lib/socket.js"

dotenv.config();




const PORT = process.env.PORT;
const _dirname=path.resolve();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(_dirname, "..", "frontend", "chat-app", "dist")));

    app.use((req, res) => {
        res.sendFile(
            path.join(_dirname, "..", "frontend", "chat-app", "dist", "index.html")
        );
    });
}

server.listen(PORT, () => {
    console.log("Server is running on port", PORT);
    connectDB();
});