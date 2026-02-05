import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./configs/db.js";
import authRoutes from "./routes/authRoutes.js";
import postRoutes from "./routes/postRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import addressRoutes from "./routes/addressRoutes.js";
import errorHandler from "./middlewares/errorMiddleware.js";

const app = express();

await connectDB();

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.use("/api", authRoutes);
app.use("/api", postRoutes);
app.use("/api", userRoutes);
app.use("/api", orderRoutes);
app.use("/api", addressRoutes);

// ERROR handler
app.use(errorHandler);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
