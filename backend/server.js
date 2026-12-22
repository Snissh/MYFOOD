import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import userRouter from "./routes/userRoute.js";
import foodRouter from "./routes/foodRoute.js";
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";
import testRouter from "./routes/testRoute.js";

const app = express();
const port = process.env.PORT || 4000;

const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    process.env.FRONTEND_URL,
    process.env.ADMIN_URL,
    ...(process.env.CLIENT_ORIGINS || "").split(",").map((origin) => origin.trim())
].filter(Boolean);

app.use(cors({
    origin(origin, callback) {
        // Allow server-to-server requests and configured browser origins only.
        if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
        return callback(new Error("Origin is not allowed by CORS"));
    }
}));
app.use(express.json());

app.use("/api/user", userRouter);
app.use("/api/food", foodRouter);
app.use("/images", express.static("uploads"));
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);
app.use("/api", testRouter);

app.get("/", (req, res) => {
    res.send("API Working");
});

const startServer = async () => {
    try {
        await connectDB();
        app.listen(port, () => console.log(`Server listening on port ${port}`));
    } catch (error) {
        console.error("Unable to start API:", error);
        process.exit(1);
    }
};

startServer();
