# Volunteer Match DC

AI-powered volunteer matching platform for Washington DC. Find your perfect volunteer opportunity in under 60 seconds.

## Features

- 🤖 AI-powered matching with Google Gemini
- 🎯 Personalized opportunity recommendations
- ✉️ One-click outreach message generation
- 📱 Mobile-responsive design
- ♿ Accessibility-first approach
- 🚀 No database, no auth, pure hackathon speed

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- TailwindCSS
- Google Gemini API (@google/generative-ai)

## Setup

1. Clone and install:
   ```bash
   git clone [repo]
   cd volunteer-match-dc
   npm install
   ```

2. Set up environment:
   ```bash
   cp .env.example .env.local
   # Add your Gemini API key to .env.local
   # Get your key from: https://makersuite.google.com/app/apikey
   ```

3. Run dev server:
   ```bash
   npm run dev
   ```

4. Open http://localhost:3000

## Usage

1. Click "Find My Match"
2. Fill out your preferences (skills, causes, availability)
3. Get AI-ranked opportunities
4. View opportunity details
5. Generate personalized outreach messages
6. Copy and send!

## Project Structure

- `/app` - Next.js pages and API routes
- `/components` - Reusable UI components
- `/lib` - Utilities and AI logic
- `/data` - Opportunity dataset (25 opportunities)

## API Routes

- `POST /api/match` - Get top 3 matched opportunities
- `POST /api/message` - Generate outreach message

## Demo Mode

If the Gemini API key is not set, the app will automatically fall back to deterministic matching with templated reasons. This ensures the app works even without API access.

## Features

### Matching Algorithm

1. **Baseline Scoring**: Deterministic scoring based on:
   - Ward match (10 points)
   - Availability match (20 points)
   - Time commitment match (15 points)
   - Skills overlap (25 points max)
   - Cause overlap (25 points max)
   - Accessibility match (5 points per match)

2. **AI Enhancement**: Top 10 opportunities are sent to Gemini for final ranking and reason generation

3. **Fallback**: If AI fails, uses deterministic top 3 with templated reasons

### Outreach Messages

- AI-generated personalized emails
- Includes subject line and body
- References volunteer's skills and causes
- Professional but warm tone
- Fallback template if AI unavailable

## Data

The app includes 25 pre-seeded volunteer opportunities across all 8 DC wards, covering:
- Education
- Food insecurity
- Environment
- Homelessness
- Healthcare
- Seniors
- Immigration
- Animals
- Community safety
- Youth
- Arts & Culture

## License

MIT
