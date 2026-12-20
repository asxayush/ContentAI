# Content AI 

An AI-powered content generation platform that helps creators generate engaging, high-quality content effortlessly. Built using **LangChain** and **Google Gemini API**, Content AI makes content creation faster and easier.

##  Features

- **Blog Generator:** Generate detailed, engaging, and SEO-friendly blog posts with titles, introductions, headings, and conclusions.
- **YouTube Description Generator:** Create compelling YouTube video descriptions with hooks, summaries, relevant keywords, and calls to action.
- **Instagram Caption Generator:** Generate engaging social media captions with relevant hashtags.
- **AI-Powered Generation:** Uses Google Gemini through LangChain to generate contextual and high-quality content.
- **Custom Instructions:** Add additional instructions to personalize generated content.
- **Simple Interface:** Easy-to-use interface for generating content.

##  Tech Stack

- **Frontend:** React.js
- **Styling:** Tailwind CSS, Shadcn UI
- **AI Framework:** LangChain
- **AI Model:** Google Gemini
- **Language:** JavaScript
- **API:** Google Gemini API
- **DB:** PostresSQL

##  Installation & Setup

### 1. Clone the repository

```bash
git clone `https://github.com/asxayush/ContentAI`
cd content-ai
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in your backend directory and add your Gemini API key:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Get your API key from [Google AI Studio](https://aistudio.google.com/).

### 4. Start the development server

```bash
npm run dev
```

Run the frontend and backend using their respective development scripts if they are configured separately.



##  Environment Variables

| Variable | Description |
|---|---|
| `GEMINI_API_KEY` | Google Gemini API key |

**Important:** Never expose your Gemini API key in frontend code or commit your `.env` file to GitHub.

##  Project Goal

The main goal of Content AI is to simplify content creation by leveraging Large Language Models (LLMs) and AI-powered workflows, allowing users to generate platform-specific content with minimal effort.

##  Contributing

Contributions, issues, and feature requests are welcome!

Feel free to fork this repository and submit a pull request.

##  License

This project is open-source and available under the MIT License.