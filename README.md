
AI Career Coach
AI Career Coach is an intelligent, AI-powered platform built using Next.js, Clerk, Gemini, and Neon. It helps users build professional resumes, create personalized cover letters, and attend quizzes tailored to their profile and career goals. The platform also delivers weekly updated insights on trending technologies to keep users informed and competitive.

Features
User Authentication: Secure and smooth authentication with Clerk.

Resume Builder: Interactive resume creation tailored to the user's details and career aspirations.

Cover Letter Generator: AI-powered personalized cover letter creation.

Quizzes: Career-relevant quizzes that adapt based on user data to test knowledge and skills.

Insights & Trends: Weekly updated insights and trending technology guides to help users stay ahead in their field.

Real-time Data: Utilizes Gemini AI for dynamic content generation and Neon as the backend database.

Technology Stack
Frontend: Next.js — React framework for fast, scalable, and SEO-friendly web applications.

Authentication: Clerk — User management and authentication.

AI Integration: Gemini API — Advanced language AI for resume, cover letter, and quiz content generation.

Database: Neon — Serverless Postgres for scalable and efficient data storage.

Getting Started
Prerequisites
Node.js (version 16+ recommended)

npm or yarn

Clerk account for authentication setup

Access to Gemini API

Neon database setup

```
DATABASE_URL=

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/onboarding
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/onboarding

GEMINI_API_KEY=

```
