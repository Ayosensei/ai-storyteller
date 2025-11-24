# AI Storyteller

AI Storyteller is a modern web application that uses Google's Generative AI to weave magical tales based on your prompts. With a beautiful, glassmorphic user interface, it offers a premium experience for generating, reading, and sharing stories.

## Features

- **AI-Powered Story Generation**: Utilizes Google's advanced Generative AI models to create unique and engaging stories.
- **Customization**: Tailor your story by selecting:
  - **Genre**: Fantasy, Sci-Fi, Horror, Romance, Mystery, etc.
  - **Tone**: Funny, Serious, Dark, Whimsical.
  - **Length**: Short, Medium, Long.
- **Modern UI/UX**: A visually stunning interface featuring glassmorphism, smooth gradients, and micro-animations.
- **Copy to Clipboard**: Easily copy your generated stories to share them with others.
- **Responsive Design**: Fully optimized for both desktop and mobile devices.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Library**: [React](https://react.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **AI Integration**: [Google Generative AI SDK](https://www.npmjs.com/package/@google/generative-ai)

## Getting Started

Follow these steps to set up the project locally.

### Prerequisites

- Node.js (v18 or later recommended)
- npm, yarn, pnpm, or bun
- A Google Gemini API Key (Get one [here](https://aistudio.google.com/app/apikey))

### Installation

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd ai-storyteller
   ```

2. **Install dependencies:**

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables:**

   Create a `.env.local` file in the root directory and add your Gemini API key:

   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

4. **Run the development server:**

   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open the app:**

   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Usage

1. Enter a creative prompt in the text area (e.g., "A lonely robot who discovers a flower on Mars").
2. (Optional) Select a Genre, Tone, and Length to refine the output.
3. Click **"Generate Story"**.
4. Wait for the AI to weave your tale.
5. Read your story and use the **"Copy"** button to save it to your clipboard.
