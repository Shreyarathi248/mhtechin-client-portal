import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import transporter from "./config/mail.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(express.json());
app.use("/api/auth", authRoutes);

// Test Route
app.get("/", (req, res) => {
    res.send("🚀 MHTECHIN Backend is Running...");
});

const PORT = process.env.PORT || 5000;


app.get("/send-test-mail", async (req, res) => {
    try {

        await transporter.sendMail({

            from: process.env.EMAIL,

            to: process.env.EMAIL,

            subject: "MHTECHIN Email Test",

            text: "Congratulations! Your email service is working."

        });

        res.json({
            success: true,
            message: "Email sent successfully."
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
});

app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
});