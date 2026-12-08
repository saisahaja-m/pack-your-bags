# Pack Your Bags

An India-focused travel discovery and trip-planning website.

## Features
- Explore Indian destinations with search and mood filters
- Destination details, travel tips and indicative budgets
- Destination-specific stay categories and indicative price ranges
- Transport mode estimates and a route-planning calculator
- Supabase authentication, trip saving and wishlist
- Bunty travel assistant API powered by Groq

## Tech
- HTML, CSS and vanilla JavaScript (the main interface is in `index.html`)
- Vercel serverless function (`api/chat.js`)
- Supabase Auth and database
- Groq Chat Completions API

## Deploy
Import this repository into Vercel. The project root should be the repository root.

Set the following Vercel environment variable for Bunty:
- `GROQ_API_KEY`: a Groq API key. Keep it in Vercel only; never commit it.

The public Supabase project URL and publishable key are configured in the browser app. Database-backed trips and wishlist require the SQL in `supabase/schema.sql` to be run in the Supabase SQL Editor.

## Important notes
Hotel suggestions and route fares are planning examples, not live inventory, bookings, schedules or fare quotes. The app does not make reservations.
