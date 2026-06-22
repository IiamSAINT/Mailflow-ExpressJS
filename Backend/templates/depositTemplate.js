const baseTemplate = require("./baseTemplate");

const depositTemplate = (amount) => {
    const content = `
    <h3 style="color:green;margin-top:0;">Deposit Successful</h3>

    <p>Your account has been credited with:</p>

    <div style="background:#ecfdf5;padding:15px;border-radius:8px;text-align:center;">
      <h1 style="margin:0;color:#065f46;">₦${amount}</h1>
    </div>

    <p style="margin-top:20px;">If this wasn't you, contact support immediately.</p>
  `;

    return baseTemplate(content);
};

module.exports = depositTemplate;