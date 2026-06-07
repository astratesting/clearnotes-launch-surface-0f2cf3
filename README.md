# ClearNotes - A Calm System for Meeting Clarity

ClearNotes is an AI-powered meeting notetaker that joins your calls, transcribes everything, and delivers clear action items to your inbox. Built as a "Calm System" — an airy product experience that reduces meeting chaos.

## Features

- **Automatic Call Joining**: Connects to Zoom, Google Meet, and Microsoft Teams
- **AI-Powered Transcription**: Speaker detection and context-aware transcription
- **Smart Action Items**: Automatically extracts commitments, deadlines, and tasks
- **Email Delivery**: Action items delivered to your inbox minutes after the call
- **Calm Design**: Soft gradients, generous whitespace, harbor-inspired aesthetic

## Tech Stack

### Frontend
- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **React Hook Form** with Zod validation

### Backend
- **FastAPI** (Python) for the waitlist API
- **SMTP** integration for email notifications
- **Pydantic** for data validation

## Getting Started

### Prerequisites
- Node.js 18+
- Python 3.9+
- npm or yarn

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env.local
# Edit .env.local with your configuration
npm run dev
```

The frontend will be available at `http://localhost:3000`.

### Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env with your configuration
uvicorn main:app --reload
```

The backend API will be available at `http://localhost:8000`.

## Environment Variables

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_ANALYTICS_ID=
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Backend (.env)
```
DATABASE_URL=postgresql://user:password@localhost:5432/clearnotes
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
ADMIN_EMAIL=admin@clearnotes.ai
ADMIN_SECRET=your-admin-secret
ALLOWED_ORIGINS=http://localhost:3000
```

## Project Structure

```
clearnotes-landing/
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   └── globals.css
│   │   ├── components/
│   │   │   ├── Header.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── FeatureCards.tsx
│   │   │   ├── ValueProposition.tsx
│   │   │   ├── HowItWorks.tsx
│   │   │   ├── Testimonials.tsx
│   │   │   ├── WaitlistForm.tsx
│   │   │   └── Footer.tsx
│   │   └── lib/
│   │       └── utils.ts
│   ├── __tests__/
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── tailwind.config.js
├── backend/
│   ├── main.py
│   └── requirements.txt
├── README.md
└── .github/
    └── workflows/
        └── ci.yml
```

## Design System

### Colors
- **Sky Blue**: `#87CEEB` - Primary brand color
- **Mint**: `#98FB98` - Secondary accent
- **Sand**: `#F4A460` - Warm accent
- **Soft White**: `#FAFAFA` - Background

### Typography
- **Primary**: Geist (sans-serif)
- **Accent**: Lora (serif)

## Testing

```bash
# Frontend tests
cd frontend
npm test

# Backend tests
cd backend
pytest
```

## Deployment

### Frontend (Vercel)
```bash
npm run build
vercel --prod
```

### Backend (Render/Heroku)
Deploy to your preferred platform using the FastAPI application.

## License

MIT License

## Contact

- Website: [clearnotes.ai](https://clearnotes.ai)
- Email: hello@clearnotes.ai
