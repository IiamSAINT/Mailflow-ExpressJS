const express = require("express");
const router = express.Router();

const sendEmail = require("../services/emailService");
const depositTemplate = require("../templates/depositTemplate");
const withdrawTemplate = require("../templates/withdrawTemplate");

router.post("/deposit", async (req, res) => {
    const { email, amount } = req.body;

    await sendEmail(
        email,
        "Deposit Successful",
        depositTemplate(amount)
    );

    res.json({ message: "Deposit successful" });
});

router.post("/withdraw", async (req, res) => {
    const { email, amount } = req.body;

    await sendEmail(
        email,
        "Withdrawal Successful",
        withdrawTemplate(amount)
    );

    res.json({ message: "Withdrawal successful" });
});

module.exports = router;