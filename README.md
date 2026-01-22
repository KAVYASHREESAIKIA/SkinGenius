# SkinGenius - AI Personalized Skincare

SkinGenius is a premium AI-powered web application that analyzes your skin profile and environment to provide personalized skincare routines, product recommendations, and lifestyle tips using Google Gemini.

## Features

- **AI Analysis**: Powered by Google Gemini to generate custom skincare reports.
- **Personalized Dashboard**: Track your skin metrics and view detailed reports.
- **Premium Design**: Modern, glassmorphic UI with smooth animations.
- **Secure Authentication**: User accounts with encrypted passwords.
- **Environment Aware**: Factors in temperature and humidity for better advice.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS
- **Database**: SQLite (via Prisma)
- **Auth**: NextAuth.js v5
- **AI**: Google Gemini API

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Setup**
   The `.env` file is already created. You must update it with your Google Gemini API Key:
   ```env
   GEMINI_API_KEY="your-gemini-api-key-here"
   AUTH_SECRET="your-secret-key"
   DATABASE_URL="file:./dev.db"
   ```
   Get your key from [Google AI Studio](https://makersuite.google.com/app/apikey).

3. **Database Setup**
   Initialize the SQLite database:
   ```bash
   npx prisma db push
   ```

4. **Run the App**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to see the app.

## Project Structure

- `src/app`: Page routes and layouts.
- `src/components`: UI components (Dashboard, Forms).
- `src/lib`: Utilities (Database, AI).
- `prisma`: Database schema.

## Troubleshooting

- If you see `PrismaClientInitializationError`, ensure you ran `npx prisma db push`.
- If analysis fails, check your `GEMINI_API_KEY`.
