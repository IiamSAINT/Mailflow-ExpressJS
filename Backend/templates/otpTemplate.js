const baseTemplate = require("./baseTemplate");

const otpTemplate = (otp) => {
    const content = `
    
    <!-- Title -->
    <h2 style="margin-top:0;color:#0f172a;">Verify Your Login</h2>

    <p style="color:#475569;font-size:14px;">
      We noticed a login attempt. Use the verification code below to continue.
    </p>

    <!-- OTP BOX -->
    <div style="
      margin:30px 0;
      padding:20px;
      background:#f8fafc;
      border:1px solid #e2e8f0;
      border-radius:10px;
      text-align:center;
    ">
      <p style="margin:0;font-size:12px;color:#64748b;">Your Code</p>
      
      <h1 style="
        margin:10px 0 0;
        font-size:32px;
        letter-spacing:10px;
        color:#0f172a;
      ">
        ${otp}
      </h1>
    </div>

    <!-- Info -->
    <p style="font-size:13px;color:#64748b;">
      This code expires in <strong>5 minutes</strong>.
    </p>

    <!-- Warning Box -->
    <div style="
      margin-top:20px;
      padding:12px;
      background:#fff7ed;
      border:1px solid #fed7aa;
      border-radius:8px;
      font-size:13px;
      color:#9a3412;
    ">
      If you didn't request this login, please secure your account immediately.
    </div>

  `;

    return baseTemplate(content);
};

module.exports = otpTemplate;