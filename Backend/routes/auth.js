const express = require("express");
const router = express.Router();

const sendEmail = require("../services/emailService");
const generateOTP = require("../utils/otp");
const otpTemplate = require("../templates/otpTemplate");

let otpStore = {};

router.post("/login", async (req, res) => {
    const { email } = req.body;

    const otp = generateOTP();

    otpStore[email] = {
        otp,
        expires: Date.now() + 5 * 60 * 1000
    };

    await sendEmail(
        email,
        "Your OTP Code",
        otpTemplate(otp)
    );

    res.json({ message: "OTP sent" });
});

module.exports = router;