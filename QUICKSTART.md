# Quick Start Guide

## Prerequisites

- Node.js 18+ installed
- A Gemini API key (get one at https://makersuite.google.com/app/apikey)

## Installation Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create environment file:**
   ```bash
   # Create .env.local file
   echo "GEMINI_API_KEY=your_api_key_here" > .env.local
   ```
   
   Or manually create `.env.local` with:
   ```
   GEMINI_API_KEY=your_actual_api_key_here
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to http://localhost:3000

## Testing Without API Key

The app will work without a Gemini API key! It will automatically fall back to deterministic matching with templated reasons. This is perfect for demos or testing.

## Key Features to Test

1. **Home Page** (`/`) - Hero section with CTAs
2. **Match Form** (`/match`) - Fill out preferences
3. **Results** (`/results`) - View top 3 matches
4. **Opportunity Detail** (`/opportunity/[id]`) - View full details and generate message
5. **Browse** (`/opportunities`) - Filter and search all opportunities

## Troubleshooting

- **Port 3000 already in use?** Change it: `PORT=3001 npm run dev`
- **API errors?** Check your `.env.local` file has the correct key
- **Build errors?** Run `npm install` again to ensure all dependencies are installed
