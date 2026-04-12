# ✨ Sonakshi's AI SaaS Platform ✨

[![Author](https://img.shields.io/badge/Author-Sonakshi-purple.svg)](https://github.com/sonakshi)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black.svg)](https://nextjs.org/)

Hey there! Welcome to my personal AI SaaS Platform. I built this project to create a fast, scalable, and beautifully designed application powered by modern web technologies. My goal was to create an elegant boilerplate that integrates robust authentication, an atomic credit system, and the latest Google Gemini AI into a sleek interface.

## 🚀 What It Does

- **Secure Auth & Database**: Leverages Supabase Auth for seamless user management and Prisma with PostgreSQL for structured, reliable data handling.
- **Smart AI Integration**: Uses Google Gemini Pro to generate high-quality AI responses.
- **Fair Credit System**: Implements atomic credit deduction (1 credit per API call) ensuring no race conditions or overcharging.
- **Stunning UI/UX**: A dark-themed, highly responsive, and premium SaaS aesthetic tailored for modern standards.
- **Usage Tracking**: Keeps a close eye on API usage for every user seamlessly.

## 🛠️ The Tech Stack I Used

- **Framework**: [Next.js](https://nextjs.org/) (App Router, v16+)
- **Database**: [Supabase](https://supabase.com/) & [Prisma v7](https://www.prisma.io/)
- **AI Magic**: [@google/generative-ai](https://www.npmjs.com/package/@google/generative-ai)
- **Styling**: Tailwind CSS
- **Notifications**: [Sonner](https://sonner.stevenlyui.com/)
- **Icons**: Lucide React

## 🏁 How to Run It Locally

If you want to spin this up on your own machine, follow these steps:

### 1. Clone & Install

```bash
git clone https://github.com/sonakshi/ai_saas.git
cd ai_saas
npm install
```

### 2. Environment Setup

Copy `.env.example` to `.env.local` and fill in your keys:

```bash
cp .env.example .env.local
```

### 3. Database Initialization

```bash
npx prisma db push
npx prisma generate
```

### 4. Run the Dev Server

```bash
npm run dev
```

## 📬 Get in Touch

Feel free to reach out if you have any questions or want to collaborate!
- **Author**: Sonakshi
- **Email**: sonakshi@example.com

## 📄 License

This project is licensed under the MIT License.
