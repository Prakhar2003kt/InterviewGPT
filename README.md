
# InterviewGPT

A chatbot application to help users prepare for behavioral interviews. Upload your resume PDF and get personalized interview questions based on job descriptions.

This project is built using Next.js and utilizes AI for chat completion. The resume PDF is processed using PDF.js to extract text content.

## Getting Started

First, create a `.env.local` file with your API keys:

```
OPENROUTER_API_KEY=your_api_key_here
```

Install the dependencies:

```bash
yarn install
```

To start the development server:

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Features

- PDF resume upload and text extraction
- Job description input
- Interview type selection
- AI-powered interview questions
- Interactive chat interface

## Tech Stack

- Next.js
- React
- TypeScript
- PDF.js
- Tailwind CSS
