# NestJS TOTP MFA PoC

This project is a Proof of Concept (PoC) that implements Multi-Factor Authentication (MFA) using Time-based One-Time Passwords (TOTP).

It is built with **NestJS** and uses the `otplib` library for generating and validating tokens compatible with authenticators like Google Authenticator, Microsoft Authenticator, or Authy.

## Features

-   Unique secret generation per user.
-   `otpauth://` URI generation for QR code creation.
-   Token verification to enable MFA.
-   Token validation for login (simulated).
-   **In-Memory Storage**: Secrets are stored in local variables (Map), so they will be lost when the server restarts.

## Prerequisites

-   Node.js (LTS recommended)
-   pnpm (or npm/yarn)

## Installation

1.  Clone the repository.
2.  Install dependencies:

```bash
pnpm install
```

## Running the Server

To start the API in development mode:

```bash
pnpm run start:dev
```

The application will start by default at `http://localhost:3001`.

---

## How to use the Client (`index.html`)

The project includes an `index.html` file in the root that acts as a minimalist frontend client to test the API without external tools.

### Steps to use it:
1.  Ensure the server is running (`pnpm run start:dev`).
2.  Open the `index.html` file directly in your browser (double-click it in your file explorer or drag it into the browser window).
3.  **Testing Flow**:
    *   **Section 1 (Generate Secret)**: Enter a User ID (e.g., `user1`) and click "Generate Secret & QR". Scan the resulting QR code with your favorite authenticator app on your mobile.
    *   **Section 2 (Enable MFA)**: Enter the 6-digit code shown in your mobile app and click "Enable MFA". This confirms you scanned the code correctly and activates the secret in the system.
    *   **Section 3 (Validate MFA)**: Now you can test verifying future codes. Enter the current code from your app and click "Validate Code".

---

## API Mode (Headless)

This project is primarily designed as a **REST API**. The `index.html` file is just an example consumer. You can integrate this backend with any other application (React, Angular, Mobile, etc.) or test it directly using tools like **Postman** or **cURL**.

### Available Endpoints

All endpoints expect and return JSON.

#### 1. Generate Secret & Setup
Generates a temporary secret and returns the URI for the QR code.

*   **URL**: `POST /auth/generate`
*   **Body**:
    ```json
    {
      "userId": "example_user"
    }
    ```
*   **Response**:
    ```json
    {
      "uri": "otpauth://totp/POC:NESTJS?secret=...&issuer=AngelARVM..."
    }
    ```
*   **cURL Example**:
    ```bash
    curl -X POST http://localhost:3001/auth/generate \
      -H "Content-Type: application/json" \
      -d '{"userId": "user1"}'
    ```

#### 2. Enable MFA
Confirms the user has scanned the code correctly by receiving a valid token. Moves the secret from "pending" to "active".

*   **URL**: `POST /auth/enable`
*   **Body**:
    ```json
    {
      "userId": "example_user",
      "token": "123456"
    }
    ```
*   **Response**:
    ```json
    {
      "valid": true
    }
    ```
*   **cURL Example**:
    ```bash
    curl -X POST http://localhost:3001/auth/enable \
      -H "Content-Type: application/json" \
      -d '{"userId": "user1", "token": "123456"}'
    ```

#### 3. Validate Token
Verifies a TOTP code for a user who already has MFA enabled.

*   **URL**: `POST /auth/validate`
*   **Body**:
    ```json
    {
      "userId": "example_user",
      "token": "123456"
    }
    ```
*   **Response**:
    ```json
    {
      "valid": true
    }
    ```
*   **cURL Example**:
    ```bash
    curl -X POST http://localhost:3001/auth/validate \
      -H "Content-Type: application/json" \
      -d '{"userId": "user1", "token": "123456"}'
    ```
