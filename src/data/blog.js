/**
 * Centralized Blog Data & Statistics Config
 * Designed for future headless CMS or Markdown integrations.
 */

export const authorProfile = {
  name: 'Prathamesh Agalave',
  avatarUrl: 'https://avatars.githubusercontent.com/u/104193393?v=4',
  bio: 'Computer Engineering Diploma Student & Full Stack AI Developer. Specializing in Python automation, FastAPI frameworks, and intelligent React systems.',
  socials: {
    github: 'https://github.com/prathameshagalave',
    linkedin: 'https://linkedin.com/in/prathameshagalave',
    twitter: 'https://twitter.com/prathamesh_dev'
  }
};

export const blogCategories = [
  'All',
  'Python',
  'React',
  'FastAPI',
  'Artificial Intelligence',
  'JavaScript',
  'Career',
  'Projects',
  'Tutorial',
  'Learning Notes',
  'Backend',
  'Frontend',
  'Web Development',
  'Programming'
];

export const blogStats = {
  totalPublished: 4,
  totalCategories: 14,
  estimatedReadingMinutes: 29,
  featuredCount: 1
};

export const blogData = [
  {
    id: 'blog-1',
    slug: 'fastapi-microservices-production',
    title: 'Architecting Production-Ready Microservices with FastAPI and Docker',
    subtitle: 'A comprehensive deep-dive into building scalable, self-healing Python microservices with automated testing pipelines and asynchronous database layers.',
    category: 'FastAPI',
    author: authorProfile.name,
    authorAvatar: authorProfile.avatarUrl,
    date: 'July 12, 2026',
    lastUpdated: 'July 13, 2026',
    readTime: '8 min read',
    readingMinutesNum: 8,
    tags: ['FastAPI', 'Python', 'Microservices', 'Docker', 'Backend'],
    featured: true,
    thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80',
    shortDescription: 'Explore modern microservice architectures using FastAPI, clean dependency injection patterns, async relational databases, and multi-stage Docker builds.',
    imageGallery: [
      'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80'
    ],
    headings: [
      { text: 'Introduction to Modern FastAPI', level: 2, id: 'intro-fastapi' },
      { text: 'Dependency Injection and App Architecture', level: 2, id: 'dependency-injection' },
      { text: 'Asynchronous Relational Databases with SQLAlchemy', level: 2, id: 'async-db' },
      { text: 'Containerizing Microservices with Docker', level: 2, id: 'docker-containerization' },
      { text: 'Automated Pytest Configurations', level: 2, id: 'pytest-configurations' },
      { text: 'Conclusion and Production Checklist', level: 2, id: 'conclusion' }
    ],
    content: `
## Introduction to Modern FastAPI

Modern web applications demand lightning-fast execution and real-time responsiveness. FastAPI, a modern, fast (high-performance), web framework for building APIs with Python based on standard Python type hints, has taken the backend development ecosystem by storm. By natively embracing asynchronous programming (\`async/await\`) and leveraging powerful libraries like Pydantic for data parsing, FastAPI bridges the performance gap between Python and compiled languages.

In this guide, we will step through architectural best practices for building microservices that are scale-ready, robustly tested, and fully containerized.

> **Key takeaway:** FastAPI is not just another Flask clone. It uses Starlette under the hood for routing and Pydantic for schema verification, making it one of the fastest Python frameworks available.

---

## Dependency Injection and App Architecture

One of FastAPI's superpower features is its extremely elegant dependency injection (DI) system. It allows developers to declare dependencies on endpoints, ensuring modular database sessions, authentication helpers, and configuration stores.

Here is a typical production-grade folder layout for a FastAPI microservice:

\`\`\`bash
app/
├── core/
│   ├── config.py       # Pydantic BaseSettings config
│   └── security.py     # Password hashing and JWT helpers
├── db/
│   ├── session.py      # SQLAlchemy async session builder
│   └── base.py         # SQLAlchemy Base model definition
├── models/             # SQLAlchemy DB schemas
├── schemas/            # Pydantic schemas for verification
├── api/                # API router segments
│   └── v1/
│       ├── endpoints/
│       └── router.py
└── main.py             # App initialization entry point
\`\`\`

---

## Asynchronous Relational Databases with SQLAlchemy

Using an asynchronous ORM avoids thread pool starvation and optimizes container throughput under concurrent load. Let us examine a production-grade async database session definition:

\`\`\`python
import os
from typing import AsyncGenerator
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker
from sqlalchemy.orm import declarative_base

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql+asyncpg://postgres:postgres@localhost:5432/core_db")

# Create asynchronous engine with connection pool parameters
async_engine = create_async_engine(
    DATABASE_URL,
    pool_size=20,
    max_overflow=10,
    echo=False
)

AsyncSessionLocal = async_sessionmaker(
    bind=async_engine,
    class_=AsyncSession,
    expire_on_commit=False
)

async def get_db_session() -> AsyncGenerator[AsyncSession, None]:
    """FastAPI dependency to yield asynchronous database sessions."""
    async with AsyncSessionLocal() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise
        finally:
            await session.close()
\`\`\`

Notice the use of \`get_db_session\` as an async generator, which can be injected directly into endpoints using FastAPI's \`Depends\`.

---

## Containerizing Microservices with Docker

To deploy microservices seamlessly, we require a highly optimized multi-stage Dockerfile. This reduces image sizes and eliminates compilation packages from the final production layer, hardening our application security boundaries.

\`\`\`dockerfile
# Stage 1: Build virtual environment dependencies
FROM python:3.11-slim as builder

WORKDIR /app

RUN apt-get update && apt-get install -y --no-install-recommends \\
    build-essential \\
    libpq-dev \\
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
RUN pip install --no-cache-dir --user -r requirements.txt

# Stage 2: Deploy minimal runtime
FROM python:3.11-slim as runner

WORKDIR /app

RUN apt-get update && apt-get install -y --no-install-recommends \\
    libpq5 \\
    && rm -rf /var/lib/apt/lists/*

# Copy pre-installed site-packages from builder
COPY --from=builder /root/.local /root/.local
COPY . .

ENV PATH=/root/.local/bin:$PATH
ENV PORT=3000

EXPOSE 3000

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "3000"]
\`\`\`

---

## Automated Pytest Configurations

No backend microservice is production-ready without automated test suites. Here is an optimized \`conftest.py\` for testing asynchronous routes using \`httpx.AsyncClient\` and an in-memory SQLite backend:

\`\`\`python
import pytest
from typing import AsyncGenerator
from httpx import AsyncClient
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker
from app.main import app
from app.db.session import get_db_session

TEST_DATABASE_URL = "sqlite+aiosqlite:///:memory:"

@pytest.fixture(scope="session")
def anyio_backend():
    return "asyncio"

@pytest.fixture(name="db_session")
async def db_session_fixture() -> AsyncGenerator[AsyncSession, None]:
    engine = create_async_engine(TEST_DATABASE_URL)
    session_factory = async_sessionmaker(bind=engine, class_=AsyncSession)
    
    async with session_factory() as session:
        yield session

@pytest.fixture()
async def client(db_session: AsyncSession) -> AsyncGenerator[AsyncClient, None]:
    # Override FastAPI database session dependency
    async def override_get_db():
        yield db_session
        
    app.dependency_overrides[get_db_session] = override_get_db
    async with AsyncClient(app=app, base_url="http://test") as ac:
        yield ac
    app.dependency_overrides.clear()
\`\`\`

---

## Conclusion and Production Checklist

Before pushing your service live, guarantee you satisfy these checkpoints:
1. Ensure all environment variables are correctly mapped into \`.env.example\`.
2. Encrypt JWT secret tokens and manage passwords using bcrypt wrappers.
3. Establish robust CORS middleware configurations.
4. Set up a standard relational database backup system or use Firebase Firestore where distributed scaling is required.
    `
  },
  {
    id: 'blog-2',
    slug: 'gemini-ai-agents-react',
    title: 'Building Context-Aware AI Agents with Gemini 2.5 and React',
    subtitle: 'Step-by-step implementation of RAG pipeline integration and custom instruction behaviors utilizing @google/genai SDK on Node servers.',
    category: 'Artificial Intelligence',
    author: authorProfile.name,
    authorAvatar: authorProfile.avatarUrl,
    date: 'July 05, 2026',
    lastUpdated: 'July 05, 2026',
    readTime: '10 min read',
    readingMinutesNum: 10,
    tags: ['Artificial Intelligence', 'React', 'Gemini API', 'Python', 'NodeJS'],
    featured: false,
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    shortDescription: 'An introduction to designing reactive and modular multi-agent system overlays powered by the new Gemini SDK and vectorized databases.',
    imageGallery: [
      'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80'
    ],
    headings: [
      { text: 'The Shift Towards Autonomous Agents', level: 2, id: 'shift-autonomous' },
      { text: 'Designing the Server-Side Proxy Wrapper', level: 2, id: 'server-proxy' },
      { text: 'Connecting Gemini to Vector Databases', level: 2, id: 'vector-connection' },
      { text: 'Aesthetic Interface Layouts in React', level: 2, id: 'react-interface' },
      { text: 'Future Capabilities and Edge AI', level: 2, id: 'future-capabilities' }
    ],
    content: `
## The Shift Towards Autonomous Agents

Traditional conversational systems were reactive—they simply output text when triggered with a direct prompt. Modern artificial intelligence platforms, however, focus heavily on *autonomous agentic architectures*. Agents are context-aware programs that can utilize toolsets, parse complex structures, trigger search grounding, and carry out structured reasoning loops in the background.

By utilizing Gemini 2.5 Flash and the native \`@google/genai\` TypeScript/Python SDK, developers can bootstrap autonomous agent engines with near-zero latency and high token output efficiency.

---

## Designing the Server-Side Proxy Wrapper

To keep our secret Gemini API keys safe from client-side inspection, we must implement a secure Express/Node server route proxy. Let us look at an optimized server-side implementation file:

\`\`\`typescript
import express from 'express';
import { GoogleGenAI } from '@google/genai';

const router = express.Router();

// Lazy initialization of Gemini SDK client
let ai: GoogleGenAI | null = null;

function getAIClient() {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is missing.');
    }
    ai = new GoogleGenAI({ apiKey });
  }
  return ai;
}

router.post('/api/agent/query', async (req, res) => {
  try {
    const { message, systemInstruction } = req.body;
    const client = getAIClient();

    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: systemInstruction || 'You are a highly helpful technical assistant.',
        temperature: 0.3,
        maxOutputTokens: 2048,
      }
    });

    res.json({
      success: true,
      result: response.text
    });
  } catch (error: any) {
    console.error('Gemini proxy router error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Internal Agent pipeline error.'
    });
  }
});

export default router;
\`\`\`

---

## Connecting Gemini to Vector Databases

Retrieval-Augmented Generation (RAG) is crucial to eliminate hallucinations. By creating embedding vectors for local documentation files and index-matching them using a database like ChromaDB or Pinecone, the agent can fetch matching blocks and append them directly to the LLM context.

1. **Chunking**: Break source text into 500-character segments.
2. **Embedding**: Pass chunks to Gemini's embedding model to get 768-dimension vectors.
3. **Indexing**: Store vectors in a localized SQLite-backed vector database.
4. **Retrieval**: Convert search strings into vectors, fetch top 3 matching chunks, and feed them into the model.

---

## Aesthetic Interface Layouts in React

To build a premium chat interaction screen, we use React and Tailwind with subtle animations:

\`\`\`tsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Cpu, User } from 'lucide-react';

export default function ChatWindow() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  const handleSendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setInput('');

    try {
      const res = await fetch('/api/agent/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg })
      });
      const data = await res.json();
      if (data.success) {
        setMessages(prev => [...prev, { sender: 'ai', text: data.result }]);
      }
    } catch {
      setMessages(prev => [...prev, { sender: 'ai', text: 'Error fetching agent payload.' }]);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto rounded-2xl border border-slate-800 bg-slate-950/40 backdrop-blur-md overflow-hidden flex flex-col h-[500px]">
      <div className="p-4 border-b border-slate-900 bg-slate-950 flex items-center justify-between">
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-400 flex items-center gap-2">
          <Cpu size={14} className="animate-pulse" />
          Intelligent Agent Live Node
        </span>
      </div>

      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map((msg, idx) => (
          <div key={idx} className={'flex items-start gap-2.5 ' + (msg.sender === 'user' ? 'justify-end' : 'justify-start')}>
            <div className={'p-3 rounded-2xl max-w-[80%] text-xs font-mono leading-relaxed ' + (
              msg.sender === 'user' 
                ? 'bg-sky-500 text-slate-950 font-semibold' 
                : 'bg-slate-900 text-slate-200 border border-slate-850'
            )}>
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      <div className="p-3 border-t border-slate-900 bg-slate-950/20 flex gap-2">
        <input 
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
          placeholder="Ask the active agent..."
          className="flex-grow px-3 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-100 outline-none focus:border-sky-500/40"
        />
        <button onClick={handleSendMessage} className="p-2.5 rounded-lg bg-sky-500 text-slate-950 hover:bg-sky-400 transition-colors">
          <Send size={14} />
        </button>
      </div>
    </div>
  );
}
\`\`\`

---

## Future Capabilities and Edge AI

We are only scratching the surface of autonomous code logic. In the coming year, localized models running on browser-based WebAssembly contexts will allow sub-agent operations without even hitting external servers. Designing your systems modularly today sets you up for absolute success tomorrow.
    `
  },
  {
    id: 'blog-3',
    slug: 'mastering-react-19-hooks',
    title: 'Mastering React 19: Deep-Dive into Actions, useActionState, and useOptimistic',
    subtitle: 'A developer guide on utilizing the newest interactive hooks in React 19 to streamline form submissions, state management, and user indicators.',
    category: 'React',
    author: authorProfile.name,
    authorAvatar: authorProfile.avatarUrl,
    date: 'June 20, 2026',
    lastUpdated: 'June 22, 2026',
    readTime: '6 min read',
    readingMinutesNum: 6,
    tags: ['React', 'JavaScript', 'Frontend', 'Web Development'],
    featured: false,
    thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',
    shortDescription: 'Ditch redundant pending states and try-catch wrappers. Learn how to write secure React 19 frontends with Actions and optimistic updates.',
    imageGallery: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80'
    ],
    headings: [
      { text: 'Say Goodbye to manual pending states', level: 2, id: 'manual-pending' },
      { text: 'Streamlining Form Actions', level: 2, id: 'form-actions' },
      { text: 'The useActionState Hook in Detail', level: 2, id: 'useactionstate-hook' },
      { text: 'Implementing useOptimistic UI Updates', level: 2, id: 'useoptimistic-updates' },
      { text: 'Conclusion and React 19 Readiness', level: 2, id: 'react-19-conclusion' }
    ],
    content: `
## Say Goodbye to manual pending states

For years, React developers had to manually write state variables like \`isLoading\`, \`isPending\`, or \`error\` in every single component containing server requests. Form submittals required blocking wrappers, tracking input parameters, and wrapping executions inside try-catch-finally loops.

In React 19, the concept of **Actions** is introduced. Actions automatically manage the pending state, error handling, and form transitions for you. By passing asynchronous functions directly to HTML tags, React handles execution life cycles natively.

---

## Streamlining Form Actions

In React 19, the standard \`<form>\` tag now supports passing an asynchronous function directly to the \`action\` prop:

\`\`\`tsx
// Modern React 19 Form action submission
export default function SubscribeNewsletter() {
  const handleSubscribe = async (formData) => {
    const email = formData.get("email");
    // Under the hood, React automatically marks this execution lifecycle as an Action
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API delay
    alert("Subscribed successfully: " + email);
  };

  return (
    <form action={handleSubscribe} className="space-y-2 flex gap-2">
      <input 
        name="email" 
        type="email" 
        required 
        placeholder="Enter your email" 
        className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs"
      />
      <button type="submit" className="px-4 py-2 bg-sky-500 text-slate-950 font-bold rounded-lg text-xs hover:bg-sky-400">
        Subscribe
      </button>
    </form>
  );
}
\`\`\`

---

## The useActionState Hook in Detail

To retrieve state feedback, validation error messages, and tracking indexes directly from form actions, React 19 introduces the \`useActionState\` hook (previously named \`useFormState\`):

\`\`\`tsx
import { useActionState } from 'react';

async function updateProfile(prevState, formData) {
  const username = formData.get("username");
  if (!username || username.toString().length < 3) {
    return { success: false, message: "Username must exceed 3 letters." };
  }
  // Simulate network request
  await new Promise(resolve => setTimeout(resolve, 1000));
  return { success: true, message: "Profile successfully synchronized." };
}

export function ProfileForm() {
  const [state, formAction, isPending] = useActionState(updateProfile, { success: false, message: '' });

  return (
    <form action={formAction} className="space-y-4 max-w-sm text-left">
      <div>
        <label className="block text-xs text-slate-400 font-mono mb-1">Username</label>
        <input name="username" className="w-full p-2 bg-slate-950 border border-slate-850 rounded text-xs" />
      </div>
      
      {state.message && (
        <p className={'text-xs font-mono ' + (state.success ? 'text-emerald-400' : 'text-rose-400')}>
          {state.message}
        </p>
      )}

      <button 
        type="submit" 
        disabled={isPending}
        className="w-full py-2 bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-mono font-bold rounded transition-all disabled:opacity-50"
      >
        {isPending ? 'Synchronizing...' : 'Save Settings'}
      </button>
    </form>
  );
}
\`\`\`

---

## Implementing useOptimistic UI Updates

Users hate waiting for database response times. Optimistic UI updates represent a design pattern where the client interface instantly renders the success state immediately when a button is clicked, and silently reverts if the server returns an actual failure error.

React 19 makes this trivial with the \`useOptimistic\` hook:

\`\`\`tsx
import { useOptimistic, useState } from 'react';

export function TodoApp() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Study Python Async' }
  ]);

  //useOptimistic yields the optimistic array and a function to update it
  const [optimisticTodos, setOptimisticTodos] = useOptimistic(
    todos,
    (state, newTodoText) => [
      ...state,
      { id: Date.now(), text: newTodoText }
    ]
  );

  const handleAddTodo = async (formData) => {
    const todoText = formData.get("todo");
    if (!todoText) return;

    // Trigger instant optimistic interface display
    setOptimisticTodos(todoText);

    // Call server API
    await new Promise(resolve => setTimeout(resolve, 2000));
    setTodos(prev => [...prev, { id: Date.now(), text: todoText }]);
  };

  return (
    <div className="p-4 border border-slate-850 rounded-2xl bg-slate-950/20 max-w-md text-left space-y-3">
      <h4 className="text-xs font-mono font-bold text-sky-400">Task Management Buffer</h4>
      
      <ul className="space-y-1 text-xs font-mono">
        {optimisticTodos.map(todo => (
          <li key={todo.id} className="p-2 rounded bg-slate-900 border border-slate-850/60 text-slate-300">
            {todo.text}
          </li>
        ))}
      </ul>

      <form action={handleAddTodo} className="flex gap-2">
        <input name="todo" required placeholder="New task..." className="flex-grow px-2 py-1.5 bg-slate-950 border border-slate-800 rounded text-xs text-slate-200" />
        <button type="submit" className="px-3 bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold rounded">Add</button>
      </form>
    </div>
  );
}
\`\`\`

---

## Conclusion and React 19 Readiness

React 19 represents a monumental step forward for frontend frameworks. By migrating state tracking into compiler configurations and native Action paradigms, codebase complexity is reduced by up to 30%. Start refactoring your key form segments today!
    `
  },
  {
    id: 'blog-4',
    slug: 'my-career-diploma-internship',
    title: 'My Internship Journey: Translating Academic Knowledge into Industry Systems',
    subtitle: 'An honest retrospective on navigating my computer engineering diploma, landing my first developer internship, and deploying production code.',
    category: 'Career',
    author: authorProfile.name,
    authorAvatar: authorProfile.avatarUrl,
    date: 'May 18, 2026',
    lastUpdated: 'May 18, 2026',
    readTime: '5 min read',
    readingMinutesNum: 5,
    tags: ['Career', 'Learning Notes', 'Programming', 'Projects'],
    featured: false,
    thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80',
    shortDescription: 'Highlights of building system automation modules, dealing with Git merge conflicts in collaborative environments, and developing professional stamina.',
    imageGallery: [
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80'
    ],
    headings: [
      { text: 'The Gap Between School and Code', level: 2, id: 'school-vs-code' },
      { text: 'Securing My First Developer Internship', level: 2, id: 'securing-internship' },
      { text: 'Surviving Git Merge Conflicts', level: 2, id: 'git-conflicts' },
      { text: 'Key Learnings and Career Roadmaps', level: 2, id: 'career-learnings' }
    ],
    content: `
## The Gap Between School and Code

Engineering syllabi focus heavily on foundations: data structures, relational math, Operating Systems mechanics, and low-level compilation algorithms. While extremely valuable, these theoretical concepts do not automatically teach you how to write containerized web servers, resolve CORS locks, configure JWT tokens, or build beautiful frontends using modern component frameworks.

During my Computer Engineering diploma studies, I realized that practical, self-driven building was the only bridge that could span this educational divide.

---

## Securing My First Developer Internship

Securing my first commercial developer internship came down to showing **proof of capabilities**.
- **The Portfolio**: I built a dedicated developer hub showcasing real, interactive web systems.
- **The GitHub Profile**: I focused on publishing small, clean, robust boilerplates with comprehensive README setup instructions rather than leaving messy draft scripts.
- **The Presentation**: Interviewers cared less about grades and more about how I solved bug issues, why I preferred FastAPI over Flask, and my understanding of Docker stages.

---

## Surviving Git Merge Conflicts

In school, projects are often individual. In the industry, code is a collaborative, evolving organism. My first week taught me the true meaning of version control:
- Working on feature branches instead of pushing directly to \`main\`.
- Structuring atomic, clean commits with meaningful descriptions.
- Sitting down with team leaders to resolve three-way merge conflicts without deleting critical production layers.

---

## Key Learnings and Career Roadmaps

For anyone pursuing a technical diploma or degree:
1. **Never stop building**: Create real tools that you and your peers would actively use.
2. **Optimize your profiles**: Recruiters search by keywords like *FastAPI*, *React*, and *Python Developer*.
3. **Be humble, ask questions**: Senior developers are incredible repositories of practical architecture knowledge. Engage with them actively!
    `
  }
];
