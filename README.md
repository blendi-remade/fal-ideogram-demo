# fal.ai Ideogram Character Demo

A simple Next.js demo showcasing how easy it is to integrate the [fal.ai Ideogram Character API](https://fal.ai/models/fal-ai/ideogram/character/api) into your application.

## Features

- Generate character-consistent images using AI
- Simple and clean UI with Tailwind CSS
- Server-side API route to protect your API key
- Real-time image generation with loading states

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Create a `.env.local` file in the root directory:

```env
FAL_KEY=your_fal_key_here
```

Get your API key from [fal.ai/dashboard/keys](https://fal.ai/dashboard/keys)

### 3. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## How It Works

1. **Upload a reference image** of your character
2. **Write a prompt** describing the scene or action
3. **Click Generate** and wait 30-60 seconds
4. **View your results** - consistent character in a new scene!

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- @fal-ai/client
- fal.ai Ideogram Character API

## API Integration

The demo uses a server-side API route (`/app/api/generate/route.ts`) to:
- Securely handle the FAL_KEY
- Upload reference images to fal storage
- Call the Ideogram Character API
- Return generated images

This keeps your API key safe and never exposes it to the client.
