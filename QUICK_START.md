# Quick Start for Video Demo

## Setup Steps (30 seconds)

1. **Create `.env.local` file** in the `demo` directory:
   ```
   FAL_KEY=your_actual_key_here
   ```

2. **Run the app**:
   ```bash
   npm run dev
   ```

3. **Open** http://localhost:3000

## Demo Flow (what to show)

1. **Show the clean UI** - emphasize simplicity
2. **Upload a character reference image** (any portrait/character)
3. **Write a prompt** like:
   - "The character sitting at a cafe in Paris"
   - "The person hiking in the mountains"
   - "This character as a superhero"
4. **Click Generate** and wait (30-60 seconds)
5. **Show the results** - same character, different scene!

## Key Points to Mention

- **Integration took minutes** - just installed `@fal-ai/client`
- **API key stays secure** - server-side route protects it
- **Professional results** - character consistency maintained
- **Simple code** - check out the API route (only ~50 lines!)

## Files to Highlight

- `app/api/generate/route.ts` - Server-side API integration
- `app/page.tsx` - Clean UI with React hooks
- That's it! Super simple.

