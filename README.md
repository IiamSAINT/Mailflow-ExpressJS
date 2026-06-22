# Email Simulator Backend

A sleek Node.js and Express backend service designed to simulate and dispatch transactional/authentication emails. This application integrates with the [Resend API](https://resend.com) to send beautifully formatted, responsive HTML emails for One-Time Password (OTP) login flows, deposit confirmations, and withdrawal notifications.

---

## 🚀 Features

- **OTP Verification Flow**: Dynamically generates and sends secure 6-digit verification codes valid for 5 minutes.
- **Transactional Notifications**: Dispatches automated HTML receipts for deposit and withdrawal operations.
- **Premium Responsive Templates**: Utilizes modular, custom-styled HTML templates built on top of a centralized `baseTemplate.js` framework (including safety warning banners and proper typography layout).
- **Modern Stack**: Built with Express 5, Resend, and dotenv.

---

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Email Service**: Resend
- **Configuration**: Dotenv
- **Cross-Origin Resource Sharing**: CORS

---

## 📂 Project Structure

```text
Email_simul/
├── Backend/
│   ├── routes/
│   │   ├── auth.js            # Login OTP endpoint
│   │   └── transaction.js     # Deposit and withdrawal endpoints
│   ├── services/
│   │   └── emailService.js    # Resend email client setup and sending utility
│   ├── templates/
│   │   ├── baseTemplate.js    # Standard wrapper template (Header, Footer, Grid)
│   │   ├── depositTemplate.js # Deposit receipt template
│   │   ├── otpTemplate.js     # OTP verification template
│   │   └── withdrawTemplate.js# Withdrawal receipt template
│   ├── utils/
│   │   └── otp.js             # 6-digit random code generator
│   ├── .env.example           # Configuration template
│   └── server.js              # Server entry point
├── .gitignore                 # Excluded git tracking patterns
├── package.json               # Node metadata & dependencies
└── README.md                  # Project documentation
```

---

## ⚙️ Getting Started

### 📋 Prerequisites

- **Node.js**: Version 16.x or higher
- **Resend API Key**: Create an account at [resend.com](https://resend.com) and generate an API key.

### 🔧 Installation & Configuration

1. **Clone the Repository** (or copy to your workspace):
   ```bash
   git clone <your-repo-url>
   cd Email_simul
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the `Backend` directory:
   ```bash
   cp Backend/.env.example Backend/.env
   ```
   Open `Backend/.env` and replace `your_resend_api_key_here` with your actual Resend API Key:
   ```env
   RESEND_API_KEY=re_yourSecretKeyGoesHere
   ```

### ⚡ Running the Server

Start the development server:
```bash
node Backend/server.js
```
The server will boot up and start listening on port `5000`:
```text
Server running on port 5000
```

---

## 📡 API Reference & Testing

You can use standard tools like Postman, Bruno, or `curl` to test the API.

### 1. Send OTP Login Email
Generates a 6-digit OTP code, stores it temporarily with a 5-minute expiration, and sends it to the user.

- **URL**: `POST /auth/login`
- **Headers**: `Content-Type: application/json`
- **Request Body**:
  ```json
  {
    "email": "user@example.com"
  }
  ```
- **Example Command**:
  ```bash
  curl -X POST http://localhost:5000/auth/login \
    -H "Content-Type: application/json" \
    -d '{"email": "user@example.com"}'
  ```

### 2. Send Deposit Confirmation Email
Sends a deposit receipt email indicating the successful transaction amount.

- **URL**: `POST /transaction/deposit`
- **Headers**: `Content-Type: application/json`
- **Request Body**:
  ```json
  {
    "email": "user@example.com",
    "amount": "150.00"
  }
  ```
- **Example Command**:
  ```bash
  curl -X POST http://localhost:5000/transaction/deposit \
    -H "Content-Type: application/json" \
    -d '{"email": "user@example.com", "amount": "150.00"}'
  ```

### 3. Send Withdrawal Confirmation Email
Sends a withdrawal receipt email confirming the amount debited from the account.

- **URL**: `POST /transaction/withdraw`
- **Headers**: `Content-Type: application/json`
- **Request Body**:
  ```json
  {
    "email": "user@example.com",
    "amount": "75.00"
  }
  ```
- **Example Command**:
  ```bash
  curl -X POST http://localhost:5000/transaction/withdraw \
    -H "Content-Type: application/json" \
    -d '{"email": "user@example.com", "amount": "75.00"}'
  ```

---

## 🔒 Security & Git Recommendations

- **Never** commit the `.env` file to your repository. It contains sensitive credentials (your Resend API Key).
- The project has a pre-configured `.gitignore` file that automatically excludes files containing secrets and the `node_modules` directory.
- For production, make sure to change the sender email from Resend's default test address (`onboarding@resend.dev`) to your own verified domain.
