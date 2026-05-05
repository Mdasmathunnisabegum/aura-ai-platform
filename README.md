# Aura AI

Aura AI is a dark-theme AI learning platform prototype for modern technology careers. It helps users learn programming languages, cloud, cybersecurity, DevOps/platform engineering, and data science through guided pathways, quizzes, code labs, and an AI-style learning chatbot.

## Features

- Responsive website and mobile-ready PWA shell
- Login page with user and admin modes
- Aura AI hand-star logo and dark GitHub-inspired interface
- Learning pathways for Python, C, C++, Java, SQL, cloud, cybersecurity, DevOps/platform engineering, and data science
- W3Schools basics links for each learning path
- AI Assistant that recommends what to learn based on target technology
- Code Lab with backend execution endpoint
- JavaScript and Python local execution when runtimes are available
- SQL practice output simulation
- C, C++, and Java runner support when GCC, G++, and JDK are installed
- Logic, time complexity, and space complexity suggestions after code execution
- Topic-based quizzes with marks and grades
- Career roadmap and certification guidance
- Admin console demo for future platform updates

## Run Locally

```bash
npm start
```

Open:

```text
http://localhost:4173
```

## Demo Admin Login

```text
Email: admin@aura.ai
Password: aura-admin
```

## Notes

This is a first working prototype. The frontend is intentionally dependency-light so it runs on the current machine without requiring Node 20 or a package install. The backend is a small Node server that can later be upgraded to connect real AI APIs such as Grok, OpenAI, Gemini, or a custom RAG backend.

## Suggested Next Steps

- Add real authentication and database storage
- Connect a production LLM API for the chatbot
- Add secure containerized code execution for all languages
- Add admin-managed lessons and quiz creation
- Deploy as a web app and package as a mobile app with Capacitor or React Native
