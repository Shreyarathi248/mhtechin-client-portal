import bcrypt from "bcryptjs";
import { v4 as uuidv4 } from "uuid";

import transporter from "../config/mail.js";
import { generateOTP } from "../utils/generateOTP.js";
import { readUsers, saveUsers } from "../utils/fileHelper.js";

// ==============================
// SIGNUP
// ==============================
export const signup = async (req, res) => {
    try {

        let { name, email, password } = req.body;

        name = name?.trim();
        email = email?.trim().toLowerCase();

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });
        }

        const users = await readUsers();

        const existingUser = users.find(
            user => user.email.toLowerCase() === email
        );

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "Email already registered."
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const otp = generateOTP();

        const newUser = {
            id: uuidv4(),
            name,
            email,
            password: hashedPassword,
            otp: String(otp),
            verified: false,
            createdAt: new Date().toISOString()
        };

        // Send Email
        await transporter.sendMail({
            from: process.env.EMAIL,
            to: email,
            subject: "MHTECHIN Email Verification",
            html: `
                <div style="font-family:Arial;padding:20px">
                    <h2>Welcome to MHTECHIN 🚀</h2>

                    <p>Your verification code is:</p>

                    <h1 style="color:#0A66C2;letter-spacing:6px;">
                        ${otp}
                    </h1>

                    <p>This OTP is valid until your account is verified.</p>
                </div>
            `
        });

        users.push(newUser);

        await saveUsers(users);

        return res.status(201).json({
            success: true,
            message: "OTP sent successfully."
        });

    } catch (error) {

        console.error("Signup Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

// ==============================
// VERIFY OTP
// ==============================
// ==============================
// VERIFY OTP
// ==============================
export const verifyOTP = async (req, res) => {
    try {

        let { email, otp } = req.body;

        email = email?.trim().toLowerCase();
        otp = String(otp).trim();

        if (!email || !otp) {
            return res.status(400).json({
                success: false,
                message: "Email and OTP are required."
            });
        }

        const users = await readUsers();

        const user = users.find(
            u => u.email.toLowerCase() === email
        );

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        if (user.verified) {
            return res.status(400).json({
                success: false,
                message: "Email already verified."
            });
        }

        // ==========================
        // DEBUG LOGS
        // ==========================
        console.log("\n========== OTP DEBUG ==========");
        console.log("Email Received :", `"${email}"`);
        console.log("OTP Received   :", `"${otp}"`);
        console.log("OTP Stored     :", `"${user.otp}"`);
        console.log("Received Type  :", typeof otp);
        console.log("Stored Type    :", typeof user.otp);
        console.log(
            "OTP Match      :",
            String(user.otp).trim() === String(otp).trim()
        );
        console.log("===============================\n");

        if (String(user.otp).trim() !== String(otp).trim()) {
            return res.status(400).json({
                success: false,
                message: "Invalid OTP."
            });
        }

        user.verified = true;
        user.otp = null;

        await saveUsers(users);

        return res.status(200).json({
            success: true,
            message: "Email verified successfully."
        });

    } catch (error) {

        console.error("Verify OTP Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

// ==============================
// LOGIN
// ==============================
export const login = async (req, res) => {
    try {

        let { email, password } = req.body;

        email = email?.trim().toLowerCase();

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required."
            });
        }

        const users = await readUsers();

        const user = users.find(
            u => u.email.toLowerCase() === email
        );

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        if (!user.verified) {
            return res.status(403).json({
                success: false,
                unverified: true,
                message: "Please verify your email first."
            });
        }

        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                success: false,
                message: "Incorrect password."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Login successful.",
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {

        console.error("Login Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};