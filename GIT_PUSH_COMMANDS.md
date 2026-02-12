# Git Commands to Push Volunteer Match DC to GitHub

## Step 1: Navigate to your project
cd "/Users/krishnasaima/volunteer in dc"

## Step 2: Initialize git (if not already done)
git init

## Step 3: Add all files
git add .

## Step 4: Commit your code
git commit -m "Initial commit: Volunteer Match DC - AI-powered volunteer matching platform

Features:
- Next.js 14 with App Router and TypeScript
- Modern 3D UI with mesh gradients and glassmorphism
- AI-powered matching with Google Gemini
- 25 seeded DC volunteer opportunities
- Responsive design with Tailwind CSS
- Match form, results, and opportunity details pages
- AI-generated outreach messages
- Browse and filter opportunities"

## Step 5: Add your GitHub repository as remote
git remote add origin https://github.com/Krishna-3101/Volunteer-in-DC.git

## Step 6: Set the main branch
git branch -M main

## Step 7: Push to GitHub
git push -u origin main
