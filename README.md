# Pranjal Shukla — Senior Python Backend & Generative AI Engineer Portfolio

> **Live Portfolio:** [https://pranjal-shukla-portfolio-indol.vercel.app/](https://pranjal-shukla-portfolio-indol.vercel.app/)

A production-grade Python Django web application representing **Pranjal Shukla's** engineering portfolio, highlighting deep expertise in **Python backends, distributed microservices, event-driven streaming (Apache Kafka, Offset Explorer), workflow orchestration (Temporal.io), in-memory stores (Redis, Valkey), distributed task workers (Celery), containerization (Docker, Kubernetes), enterprise CI/CD (Jenkins, GitLab, Bitbucket), and Generative AI (LangGraph, LangChain, Whisper AI) across AWS, GCP, and Azure**.

---

## 🚀 Key Features

1. **Full Python Django Architecture**:
   - Django 4.2 framework with modular app structure (`core` project + `portfolio` app).
   - SQLite persistence with `ContactMessage` and `Project` models.
   - Django Admin integration for reviewing inbound inquiries and managing projects.
   - RESTful API endpoints: `/api/profile/` and `/api/contact/`.

2. **Dual Theme Engine (Dark & Light Modes)**:
   - Built-in theme switcher toggle (`☀️ Light` / `🌙 Dark`) in the navbar.
   - State persisted in `localStorage`.
   - Comprehensive CSS custom variables for crisp contrast in both themes.

3. **Live Interactive Simulators**:
   - **Temporal.io Workflows & Activities Simulator**: Real-time simulation of deterministic state machines, retry policies with backoff, and saga compensations across 3 scenarios (Barclays Ultron, Maersk Helios, Tribute AI).
   - **LangGraph & RAG Pipeline Simulator**: Interactive multi-agent cyclical graph, hybrid dense+sparse vector search, Cohere re-ranking, and cloud inference across 3 presets.

4. **5 Enterprise Production Projects**:
   - **Tribute**: AI-Powered Distributed Video Processing Platform (FastAPI, Celery, Redis, Whisper AI, FFmpeg, Docker, AWS S3).
   - **Helios (A.P. Moller – Maersk)**: Global Network Automation & Infrastructure Engine (Kafka, Offset Explorer, Kubernetes, NETCONF, Bitbucket Pipelines).
   - **AI Studio Platform (Netomi)**: Enterprise Autonomous Agentic Suite (Playbooks, Recipes, Dynamic Chat Widget, Non-EP to EP Export/Import, Valkey, LangGraph).
   - **Ultron (Barclays)**: Network Provisioning, Execution & Chat AI Platform (Temporal.io, Kafka, Offset Explorer, Barclays Chat AI, Jenkins, GitLab).
   - **OmniMesh**: Multi-Cloud Event-Driven Async Streaming & Vector Core (Valkey, Redis, Pinecone, ChromaDB, AWS/GCP/Azure).

5. **Direct Contact Delivery**:
   - Contact form sends inquiries directly to **pranjalshuklaji2002@gmail.com**.
   - Dual-persistence: stored in Django database table `portfolio_contactmessage` and forwarded to user inbox.
   - One-click copy email button.

---

## 📁 Project Structure

```
portfolio_mine/
├── core/                       # Django project configuration
│   ├── __init__.py
│   ├── asgi.py
│   ├── settings.py             # Settings, static dirs, template configs
│   ├── urls.py                 # Root URL routing
│   └── wsgi.py
├── portfolio/                  # Main portfolio app
│   ├── __init__.py
│   ├── admin.py                # Admin models registration
│   ├── apps.py
│   ├── models.py               # ContactMessage and Project models
│   ├── views.py                # View handlers and API endpoints
│   ├── urls.py                 # App URL routing
│   ├── static/
│   │   └── portfolio/
│   │       ├── css/
│   │       │   └── styles.css  # Dark & Light theme tokens, responsive layout
│   │       └── js/
│   │           └── app.js      # Theme toggle, Temporal & LangGraph simulators
│   └── templates/
│       └── portfolio/
│           └── index.html      # Django template with tags
├── db.sqlite3                  # SQLite database
├── manage.py                   # Django CLI management utility
├── requirements.txt            # Python dependencies
└── venv/                       # Isolated Python 3.12 virtual environment
```

---

## 💻 Running Locally

### 1. Activate Virtual Environment
```bash
cd /Users/pranchal/pranjal/practice/portfolio_mine
source venv/bin/activate
```

### 2. Run Database Migrations (Already configured)
```bash
python manage.py migrate
```

### 3. Launch Development Server
```bash
python manage.py runserver 0.0.0.0:8000
```

Open your browser and navigate to:
**http://localhost:8000**
