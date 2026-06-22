const baseTemplate = (content) => `
  <div style="margin:0;padding:0;background:#f1f5f9;">

    <table width="100%" cellpadding="0" cellspacing="0">
      <tr>
        <td align="center">

          <table width="520" cellpadding="0" cellspacing="0" style="
            background:#ffffff;
            margin:30px auto;
            border-radius:12px;
            overflow:hidden;
            font-family:Arial,sans-serif;
          ">

            <!-- HEADER -->
            <tr>
              <td style="
                background:#0f172a;
                padding:20px;
                text-align:center;
              ">
                <h2 style="color:#ffffff;margin:0;">YourApp</h2>
              </td>
            </tr>

            <!-- BODY -->
            <tr>
              <td style="padding:25px;">
                ${content}
              </td>
            </tr>

            <!-- FOOTER -->
            <tr>
              <td style="
                background:#f8fafc;
                padding:20px;
                text-align:center;
                font-size:12px;
                color:#64748b;
              ">
                <p style="margin:0;">Need help? support@yourapp.com</p>
                <p style="margin:5px 0 0;">© 2026 YourApp. All rights reserved.</p>
              </td>
            </tr>

          </table>

        </td>
      </tr>
    </table>

  </div>
`;

module.exports = baseTemplate;