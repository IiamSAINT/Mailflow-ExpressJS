const baseTemplate = require("./baseTemplate");

const withdrawTemplate = (amount) => {
    const content = `
    <h3 style="color:#dc2626;margin-top:0;">Withdrawal Successful</h3>

    <p>You have withdrawn:</p>

    <div style="background:#fef2f2;padding:15px;border-radius:8px;text-align:center;">
      <h1 style="margin:0;color:#7f1d1d;">₦${amount}</h1>
    </div>

    <p style="margin-top:20px;">If this wasn't you, secure your account immediately.</p>
  `;

    return baseTemplate(content);
};

module.exports = withdrawTemplate;