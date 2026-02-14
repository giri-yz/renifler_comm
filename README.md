# Renifler Fragrance Website

A modern fragrance website with serverless backend functionality for contact form submissions.

## Features

- **Frontend**: React with Vite, Framer Motion animations, React Router
- **Backend**: Serverless functions using Vercel Functions
- **Email Service**: Resend API for email notifications
- **Styling**: Custom CSS with CSS variables
- **Deployment**: Vercel (primary) and Netlify (alternative)

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── Contact.jsx      # Contact form with API integration
│   │   └── ...              # Other React components
│   ├── styles/
│   └── App.jsx
├── api/
│   ├── contact.js           # Vercel serverless function for email sending
│   └── package.json        # Function dependencies
├── netlify/
│   └── functions/
│       └── contact.js       # Netlify serverless function (alternative)
├── vercel.json             # Vercel configuration
├── netlify.toml           # Netlify configuration (alternative)
├── vite.config.js           # Vite configuration
├── package.json
└── .env.example             # Environment variables template
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Copy the environment template and configure:

```bash
cp .env.example .env
```

The `.env` file includes:
- `RESEND_API_KEY`: Your Resend API key for email sending

### 3. Local Development

**For Vercel development:**
```bash
npm run dev
```

**For Netlify development:**
```bash
npm run netlify:dev
```

### 4. Build for Production

```bash
npm run build
```

## Deployment

### Vercel Deployment (Recommended)

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   vercel --prod
   ```

4. **Set Environment Variables:**
   - Go to Vercel dashboard
   - Add `RESEND_API_KEY` with your Resend API key: `re_68gLTbDD_NDoZSogKv6SQevvEfWHZQJhZ`

### Netlify Deployment (Alternative)

1. Connect your repository to Netlify
2. Set environment variables in Netlify dashboard:
   - `RESEND_API_KEY`: `re_68gLTbDD_NDoZSogKv6SQevvEfWHZQJhZ`
3. Deploy automatically on push to main branch

## API Endpoints

- `POST /api/contact` - Handle contact form submissions (Vercel)
- `POST /.netlify/functions/contact` - Handle contact form submissions (Netlify)

## Email Configuration

The contact form sends emails using Resend API:
- **From**: contact@renifler.in
- **To**: fragrarenifler@gmail.com
- **API Key**: Configured in environment variables

## Functionality

- Contact form validation
- Email sending with HTML formatting
- CORS handling for cross-origin requests
- Error handling and user feedback
- Responsive design with animations

## Technologies Used

- **Frontend**: React 18, Vite, React Router, Framer Motion
- **Backend**: Vercel Functions (Node.js)
- **Email Service**: Resend API
- **Deployment**: Vercel (primary), Netlify (alternative)
- **Styling**: CSS with custom properties
