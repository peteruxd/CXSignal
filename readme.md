# CXSignal

A Next.js application that helps Designers and PMs track product friction and improve the prioritisation process.

## Features

- **Google Sign-In**: Authenticate using your Google account
- **Persona Selection**: Choose your role (Designer/PM/Other) during login
- **Dashboard**: Access multiple AI-powered agents for friction analysis
- **Theme Toggle**: Switch between light and dark themes
- **Journey Mapping Agent**: Capture and analyze user journeys
- **NPS & Feedback Analyzer**: Analyze customer feedback and NPS data
- **UX Design Review Agent**: Review UX flows and identify friction points
- **Illustration Review Agent**: Review product illustrations for alignment

## Getting Started

### Prerequisites

- Node.js 18+ 
- A Google Cloud Console project with OAuth credentials

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:

Copy `.env.local.example` to `.env.local` and fill in your values:

```bash
cp .env.local.example .env.local
```

Required environment variables:
- `NEXTAUTH_URL`: Your app URL (e.g., `http://localhost:3000`)
- `NEXTAUTH_SECRET`: A random secret (generate with `openssl rand -base64 32`)
- `GOOGLE_CLIENT_ID`: Your Google OAuth Client ID
- `GOOGLE_CLIENT_SECRET`: Your Google OAuth Client Secret

### Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API
4. Go to "Credentials" → "Create Credentials" → "OAuth client ID"
5. Configure the OAuth consent screen
6. Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
7. Copy the Client ID and Client Secret to your `.env.local` file

### Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Tech Stack

- **Next.js 14** (App Router)
- **NextAuth.js** (Auth.js) for authentication
- **React 18**
- **TypeScript**
- **Tailwind CSS** with dark mode support

## Project Structure

```
app/
  ├── (app)/          # Protected dashboard routes
  ├── (auth)/         # Public auth routes (login)
  ├── api/            # API routes (NextAuth)
  ├── components/     # React components
  ├── providers/      # Context providers (Theme, Session)
  └── globals.css     # Global styles
```

## License

Private project
