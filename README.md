# Supabase Phone Auth

A React application with Supabase phone number OTP authentication, email/password signup, and password reset functionality.

## Prerequisites

To run this project locally, you will need:


1. **Node.js**: Version 18.0.0 or higher. You can download it from [nodejs.org](https://nodejs.org/).
2. **npm**: Comes bundled with Node.js.
3. **A Supabase Account**: You need a project set up at [supabase.com](https://supabase.com).
4. **Twilio Account**: For sending SMS OTPs.

## Local Setup Instructions

1. **Clone or Download the Code**
   Download the source code to your local machine and navigate into the project directory.

2. **Install Dependencies**
   Run the following command to install all required packages:
   ```bash
   npm install
   ```

3. **Set Up Environment Variables**
   Create a file named `.env` in the root of the project (next to `package.json`).
   Copy the contents of `.env.example` into `.env` and fill in your Supabase credentials:
   ```env
   VITE_SUPABASE_URL="your-supabase-project-url"
   VITE_SUPABASE_ANON_KEY="your-supabase-anon-key"
   ```

4. **Start the Development Server**
   Run the following command to start the Vite development server:
   ```bash
   npm run dev
   ```
   The app will typically be available at `http://localhost:3000` or `http://localhost:5173`.

## Supabase Configuration Requirements

For the app to work correctly, you must configure the following in your Supabase Dashboard:

1. **Enable Phone Auth**: Go to Authentication > Providers > Phone. Enable it and enter your Twilio credentials (Account SID, Auth Token, and Message Service SID/Phone Number).
2. **Enable Email Auth**: Go to Authentication > Providers > Email. Enable it.
3. **Configure Redirect URLs**: Go to Authentication > URL Configuration. Add `http://localhost:3000/*` (or whatever port Vite uses) to your Redirect URLs so the password reset link works locally.
4. **Disable Secure Email Change (Optional)**: If you want the email to link instantly after phone verification without requiring an email click, go to Authentication > Providers > Email and turn OFF "Secure email change".
