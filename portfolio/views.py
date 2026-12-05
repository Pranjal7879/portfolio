from django.shortcuts import render, redirect, get_object_or_404
from django.http import JsonResponse
from django.conf import settings
from django.core.mail import send_mail
from django.contrib.admin.views.decorators import staff_member_required
from django.views.decorators.http import require_http_methods
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.cache import never_cache
import json
import re
import urllib.parse
import urllib.request
from .models import ContactMessage, Project

STATIC_VERSION = "20261205_figma_v10"

DEFAULT_PROJECTS = [
    {
        "id": "tribute",
        "title": "Tribute: AI-Powered Distributed Video Processing Platform",
        "company": "Tribute AI",
        "company_badge_class": "company-tribute",
        "domain": "Multimedia • Generative AI",
        "preview_theme": "amber",
        "preview_subtitle": "FastAPI • Celery • Whisper AI • FFmpeg • AWS S3",
        "preview_nodes": ["S3 Chunk Upload", "Whisper ASR", "Celery + FFmpeg", "4K S3 Output"],
        "summary": "Scalable multimedia backend and AI video generation engine creating personalized video tributes via asynchronous media pipelines, speech alignment, and automated stitching.",
        "features": [
            "Designed high-throughput asynchronous video ingestion and rendering pipelines using FastAPI, FFmpeg, and Python multi-threading.",
            "Orchestrated asynchronous render jobs, audio normalization (-14 LUFS), and dynamic video composition with Celery worker pools and Redis brokers.",
            "Integrated OpenAI Whisper AI models for automatic speech recognition (ASR), word-level audio-to-video timestamp synchronization, and multi-language subtitle alignment.",
            "Packaged processing workers in Docker containers, streaming media directly to AWS S3 with pre-signed chunked uploads and failure recovery."
        ],
        "tech_stack": ["Python", "FastAPI", "Celery", "Redis", "OpenAI Whisper AI", "FFmpeg", "Docker", "AWS S3", "PyTorch", "MySQL"],
        "highlight_stat": "60% Faster Video Rendering",
        "category_label": "Multimedia Pipeline"
    },
    {
        "id": "maersk",
        "title": "Helios: Global Network Automation & Infrastructure Engine",
        "company": "A.P. Moller – Maersk",
        "company_badge_class": "company-maersk",
        "domain": "Network Automation • Logistics",
        "preview_theme": "blue",
        "preview_subtitle": "Python • Kafka • Offset Explorer • Kubernetes • NETCONF",
        "preview_nodes": ["NETCONF / SNMP", "Kafka Telemetry", "Offset Explorer", "K8s Fleet"],
        "summary": "Carrier-grade network automation and device provisioning platform built for Maersk's global maritime logistics, terminal networking, and container routing infrastructure.",
        "features": [
            "Engineered mission-critical Python backend services automating network switch, router, and firewall provisioning across hundreds of global logistics sites.",
            "Built automated audit mechanisms interfacing via NETCONF/YANG, SNMP, and SSH to detect misconfigurations and enforce zero-touch compliance.",
            "Leveraged Apache Kafka for real-time network telemetry and inventory state changes, utilizing Offset Explorer to monitor consumer group lag and partition health.",
            "Deployed containerized backend services on Kubernetes with automated testing and CI/CD managed via Bitbucket Pipelines."
        ],
        "tech_stack": ["Python", "FastAPI / Flask", "Apache Kafka", "Offset Explorer", "Kubernetes", "Docker", "Bitbucket Pipelines", "PostgreSQL", "Cassandra", "NETCONF"],
        "highlight_stat": "Zero-Touch Fleet Provisioning",
        "category_label": "Core Infrastructure"
    },
    {
        "id": "netomi",
        "title": "AI Studio Platform: Enterprise Autonomous Agentic Suite",
        "company": "Netomi",
        "company_badge_class": "company-netomi",
        "domain": "Agentic AI • Enterprise SaaS",
        "preview_theme": "purple",
        "preview_subtitle": "LangGraph • LangChain • Valkey • MongoDB • Non-EP → EP",
        "preview_nodes": ["Playbook Graph", "Recipes Engine", "Valkey + MongoDB", "EP Migration"],
        "summary": "Autonomous conversational AI studio empowering Fortune 500 enterprises to design, customize, test, and deploy multi-agent Playbooks and Recipes at scale.",
        "features": [
            "Architected the core execution engine for Playbooks — complex, stateful multi-step agent decision trees with conditional branching, error recovery, and escalation logic.",
            "Built modular, reusable enterprise automation Recipes allowing instant instantiation of cross-system workflow patterns across customer support ecosystems.",
            "Engineered the backend configuration service for client-facing chat widgets with dynamic enterprise styling, multi-tenant caching, and streaming WebSockets.",
            "Created a zero-loss configuration serialization/deserialization engine to seamlessly migrate complex bot architectures from Non-Enterprise (Non-EP) sandboxes to live Enterprise (EP) production environments.",
            "Integrated MongoDB, Redis & Valkey for flexible bot schemas and high-concurrency state checkpoints, backed by LangChain, LangGraph, and AWS/GCP cloud infrastructure."
        ],
        "tech_stack": ["Python", "LangChain", "LangGraph", "FastAPI", "Valkey", "Redis", "MongoDB", "Celery", "Apache Kafka", "Docker", "Kubernetes", "AWS / GCP"],
        "highlight_stat": "1M+ Daily Agent Interventions",
        "category_label": "Agentic Architecture"
    },
    {
        "id": "barclays",
        "title": "Ultron: Network Provisioning, Execution & Chat AI Platform",
        "company": "Barclays",
        "company_badge_class": "company-barclays",
        "domain": "Banking • Financial Microservices",
        "preview_theme": "cyan",
        "preview_subtitle": "Temporal.io • Kafka • Barclays Chat AI • GitLab • Jenkins",
        "preview_nodes": ["Barclays Chat AI", "Temporal Saga", "Kafka + Offset", "Banking K8s"],
        "summary": "High-security financial infrastructure platform orchestrating network provisioning microservices, deterministic Temporal workflows, and conversational AI operations for Barclays.",
        "features": [
            "Architected distributed Python backend microservices managing end-to-end network device provisioning and change execution within rigorous banking audit controls.",
            "Orchestrated long-running, stateful deployment workflows using Temporal.io and Apache Kafka, ensuring deterministic execution with automated failure compensation and rollbacks.",
            "Monitored event streams and consumer partitions using Offset Explorer, ensuring zero message loss and real-time event synchronization.",
            "Integrated the Barclays Chat AI conversational assistant into Ultron, enabling network engineers to query device states, generate telemetry summaries, and execute approved commands via natural language.",
            "Hardened deployment lifecycle with Docker, Kubernetes, GitLab CI/CD, and Jenkins automation pipelines."
        ],
        "tech_stack": ["Python", "Temporal.io", "Apache Kafka", "Offset Explorer", "Barclays Chat AI", "FastAPI", "Docker", "Kubernetes", "Jenkins", "GitLab", "PostgreSQL", "DBeaver"],
        "highlight_stat": "99.99% Banking-Grade Reliability",
        "category_label": "Financial Systems"
    },
    {
        "id": "omnimesh",
        "title": "OmniMesh: Event-Driven Async Streaming & Vector Core",
        "company": "Multi-Cloud AI",
        "company_badge_class": "company-cloud",
        "domain": "High-Throughput Streaming • Vector RAG",
        "preview_theme": "emerald",
        "preview_subtitle": "Python 3.12 • Kafka • Pinecone • ChromaDB • AWS/GCP/Azure",
        "preview_nodes": ["AsyncIO Consumer", "Valkey Cache", "Pinecone + Chroma", "Multi-Cloud"],
        "summary": "High-throughput event streaming backend handling millions of daily telemetry records with real-time vector indexing and multi-cloud resilience across AWS, GCP, and Azure.",
        "features": [
            "Built async consumer engines using Python 3.12 (AsyncIO) and Apache Kafka, delivering sub-20ms event processing into in-memory Valkey and Redis clusters.",
            "Integrated ChromaDB and Pinecone vector databases with dense embeddings and cross-encoder re-ranking for ultra-low-latency semantic retrieval.",
            "Built comprehensive CI/CD pipelines deploying containerized worker fleets onto Kubernetes (K8s) clusters with automated canary rollouts.",
            "Implemented fault-tolerant failovers across AWS ECS, GCP Cloud Run, and Azure Functions, monitored via distributed OpenTelemetry tracing."
        ],
        "tech_stack": ["Python 3.12", "Apache Kafka", "Valkey", "Redis", "Celery", "Pinecone", "ChromaDB", "Cassandra", "Docker", "Kubernetes", "Jenkins", "GitLab", "AWS / GCP / Azure"],
        "highlight_stat": "20k+ Events/Sec Throughput",
        "category_label": "Distributed Core"
    }
]

TOOL_STACK = [
    {
        "category_id": "backend",
        "category_label": "Python Backend & System Design",
        "accent": "cyan",
        "tools": [
            {
                "name": "Python 3.12+ & AsyncIO",
                "short": "Py",
                "color": "#3776ab",
                "role": "Core Runtime",
                "used_in": "All Production Systems",
                "usage": "Building non-blocking AsyncIO microservices, high-concurrency Kafka consumers, typed Pydantic v2 models, and multi-threaded AI/media pipelines."
            },
            {
                "name": "FastAPI",
                "short": "FA",
                "color": "#059669",
                "role": "Async API Layer",
                "used_in": "Netomi • Barclays • Tribute",
                "usage": "Serving ultra-low-latency REST & WebSocket APIs with strict schema validation, streaming LLM token responses, and OpenAPI contracts."
            },
            {
                "name": "Django & Flask",
                "short": "Dj",
                "color": "#10b981",
                "role": "Enterprise Backends",
                "used_in": "Maersk • Internal Portals",
                "usage": "Powering full-stack web applications, admin control planes, ORM-backed banking audit logs, and modular internal automation services."
            },
            {
                "name": "System Design (HLD/LLD)",
                "short": "SD",
                "color": "#12f7d6",
                "role": "Architecture & Sagas",
                "used_in": "Barclays • Maersk • Netomi",
                "usage": "Designing fault-tolerant distributed topologies, Saga rollbacks, multi-tenant isolation, and zero-loss Non-EP to Enterprise configuration migrations."
            },
            {
                "name": "gRPC & WebSockets",
                "short": "WS",
                "color": "#38bdf8",
                "role": "Realtime & RPC",
                "used_in": "Netomi • Barclays",
                "usage": "High-speed internal microservice RPC communication and real-time bidirectional enterprise chat widget streaming."
            },
            {
                "name": "Pytest & Contract Tests",
                "short": "Pt",
                "color": "#0ea5e9",
                "role": "Quality Gates",
                "used_in": "CI/CD Pipelines",
                "usage": "Writing async fixture suites, workflow replay tests, and automated API regression checks enforced before every release."
            },
        ]
    },
    {
        "category_id": "streaming",
        "category_label": "Streaming & Task Orchestration",
        "accent": "blue",
        "tools": [
            {
                "name": "Apache Kafka",
                "short": "Kf",
                "color": "#38bdf8",
                "role": "Event Streaming Bus",
                "used_in": "Barclays • Maersk • Netomi",
                "usage": "Ingesting 20k+ telemetry & provisioning events/sec, decoupling microservices, and syncing global terminal inventory."
            },
            {
                "name": "Offset Explorer",
                "short": "OE",
                "color": "#60a5fa",
                "role": "Stream Diagnostics",
                "used_in": "Barclays • Maersk",
                "usage": "Inspecting topic partitions, tracking consumer group lag in real time, and auditing message offsets with zero data loss."
            },
            {
                "name": "Temporal.io",
                "short": "Tp",
                "color": "#0284c7",
                "role": "Durable Workflows",
                "used_in": "Barclays Ultron",
                "usage": "Orchestrating long-running stateful deployment Sagas with deterministic replay, exponential backoff retries, and automated rollbacks."
            },
            {
                "name": "Celery",
                "short": "Cl",
                "color": "#84cc16",
                "role": "Distributed Workers",
                "used_in": "Tribute AI • Netomi",
                "usage": "Running parallel GPU/CPU worker pools for 4K FFmpeg video rendering, audio normalization, and batch vector embeddings."
            },
            {
                "name": "RabbitMQ",
                "short": "RM",
                "color": "#f97316",
                "role": "Message Broker",
                "used_in": "Enterprise Queues",
                "usage": "Routing priority task queues with dead-letter exchanges (DLQ) and circuit-breaker backpressure control."
            },
            {
                "name": "NETCONF / SNMP",
                "short": "NC",
                "color": "#22d3ee",
                "role": "Network Automation",
                "used_in": "Maersk • Barclays",
                "usage": "Executing zero-touch switch, router, and firewall provisioning plus automated compliance audits across global sites."
            },
        ]
    },
    {
        "category_id": "databases",
        "category_label": "Databases, Caching & DB Tools",
        "accent": "emerald",
        "tools": [
            {
                "name": "PostgreSQL & pgvector",
                "short": "Pg",
                "color": "#3b82f6",
                "role": "Primary RDBMS + Vector",
                "used_in": "Barclays • Maersk",
                "usage": "Storing ACID banking audit trails, Temporal persistence, relational schemas, and hybrid SQL + vector similarity queries."
            },
            {
                "name": "MongoDB",
                "short": "Mg",
                "color": "#10b981",
                "role": "Document NoSQL",
                "used_in": "Netomi • SaaS Metadata",
                "usage": "Storing flexible multi-tenant Playbook trees, dynamic widget JSON configs, and schema-evolving conversational audit logs."
            },
            {
                "name": "Apache Cassandra",
                "short": "Cs",
                "color": "#06b6d4",
                "role": "Wide-Column NoSQL",
                "used_in": "Maersk • High-Write Logs",
                "usage": "Handling massive write-heavy time-series network telemetry and geo-distributed partition tolerance across clusters."
            },
            {
                "name": "MySQL",
                "short": "My",
                "color": "#f59e0b",
                "role": "Relational OLTP",
                "used_in": "Tribute • Enterprise Apps",
                "usage": "Powering structured transactional user/media metadata, indexed reporting tables, and reliable relational joins."
            },
            {
                "name": "Redis & Valkey",
                "short": "Vk",
                "color": "#ef4444",
                "role": "In-Memory Cache & Locks",
                "used_in": "Netomi • Barclays • RAG",
                "usage": "Managing sub-ms distributed device mutexes, Celery broker queues, LangGraph checkpoints, and semantic LLM caching (-68% cost)."
            },
            {
                "name": "DBeaver & DB Admin Tools",
                "short": "DB",
                "color": "#a855f7",
                "role": "Query & Schema Tooling",
                "used_in": "Daily Engineering",
                "usage": "Using DBeaver, pgAdmin & Mongo Compass for cross-DB ER inspection, EXPLAIN ANALYZE query tuning, and safe prod diagnostics."
            },
        ]
    },
    {
        "category_id": "genai",
        "category_label": "Generative AI, Agents & RAG",
        "accent": "purple",
        "tools": [
            {
                "name": "LangGraph",
                "short": "LG",
                "color": "#a855f7",
                "role": "Multi-Agent StateGraphs",
                "used_in": "Netomi AI Studio",
                "usage": "Building cyclical supervisor/critic/worker agent graphs, enterprise Playbooks, conditional routing, and human-in-the-loop checkpoints."
            },
            {
                "name": "LangChain (LCEL)",
                "short": "LC",
                "color": "#8b5cf6",
                "role": "LLM Orchestration",
                "used_in": "Netomi • Enterprise RAG",
                "usage": "Composing runnable chains, structured JSON output parsers, dynamic tool calling, and conversational memory pipelines."
            },
            {
                "name": "Hybrid RAG & Reranking",
                "short": "RG",
                "color": "#ec4899",
                "role": "BM25 + Dense + Cohere",
                "used_in": "OmniMesh • Enterprise AI",
                "usage": "Implementing semantic/parent-doc chunking, dense + BM25 hybrid retrieval, and Cohere cross-encoder re-ranking (<45ms latency)."
            },
            {
                "name": "Pinecone, Chroma & Milvus",
                "short": "Vc",
                "color": "#14b8a6",
                "role": "Vector Databases",
                "used_in": "OmniMesh • RAG Core",
                "usage": "Indexing millions of 3072-dim embeddings with HNSW & metadata filtering for high-recall semantic search."
            },
            {
                "name": "Guardrails, Evals & Caching",
                "short": "Ev",
                "color": "#6366f1",
                "role": "AI Reliability & Cost",
                "used_in": "Netomi • Barclays Chat AI",
                "usage": "Enforcing hallucination evals, PII redaction, prompt versioning, and Redis/Valkey semantic caching to cut LLM token spend by 68%."
            },
            {
                "name": "OpenAI Whisper AI",
                "short": "Wh",
                "color": "#f59e0b",
                "role": "Speech & Audio ASR",
                "used_in": "Tribute AI",
                "usage": "Extracting word-level timestamps and multi-language subtitle alignments inside automated FFmpeg/PyTorch video pipelines."
            },
            {
                "name": "Bedrock, Vertex & Azure AI",
                "short": "LM",
                "color": "#38bdf8",
                "role": "Managed LLM Gateways",
                "used_in": "Multi-Cloud AI",
                "usage": "Routing enterprise inference across AWS Bedrock (Claude), GCP Vertex AI, and Azure OpenAI with multi-cloud failover."
            },
            {
                "name": "PyTorch & FFmpeg",
                "short": "FF",
                "color": "#fb7185",
                "role": "ML & Media Engines",
                "used_in": "Tribute AI • OmniMesh",
                "usage": "Running batch GPU tensor embedding generation alongside multi-threaded 4K video stitching and LUFS audio normalization."
            },
        ]
    },
    {
        "category_id": "cloud_devops",
        "category_label": "DevOps, Multi-Cloud & CI/CD",
        "accent": "amber",
        "tools": [
            {
                "name": "AWS",
                "short": "AWS",
                "color": "#f59e0b",
                "role": "ECS • Lambda • Bedrock • S3",
                "used_in": "Tribute • Netomi • OmniMesh",
                "usage": "Hosting containerized microservices, serverless workers, pre-signed S3 chunked uploads, RDS, and CloudWatch monitoring."
            },
            {
                "name": "GCP",
                "short": "GCP",
                "color": "#3b82f6",
                "role": "GKE • Cloud Run • Vertex",
                "used_in": "Netomi • OmniMesh",
                "usage": "Running autoscaling stateless AI APIs on Cloud Run & GKE with Cloud SQL and Vertex AI model endpoints."
            },
            {
                "name": "Azure",
                "short": "Az",
                "color": "#0ea5e9",
                "role": "AKS • Functions • Cosmos",
                "used_in": "OmniMesh • Enterprise",
                "usage": "Delivering multi-cloud failover clusters on AKS, Azure Functions, Blob Storage, and Cosmos DB with VNet isolation."
            },
            {
                "name": "Docker & Kubernetes",
                "short": "K8s",
                "color": "#38bdf8",
                "role": "Containers & Orchestration",
                "used_in": "Barclays • Maersk • Netomi",
                "usage": "Building lean multi-stage Docker images and managing K8s deployments, HPA autoscaling, liveness probes, and canary rollouts."
            },
            {
                "name": "Jenkins & GitLab CI",
                "short": "CI",
                "color": "#f97316",
                "role": "CI/CD Automation",
                "used_in": "Barclays • OmniMesh",
                "usage": "Automating lint, Pytest suites, container vulnerability scans, registry pushes, and zero-downtime multi-env deployments."
            },
            {
                "name": "Bitbucket, Terraform & OTel",
                "short": "Tf",
                "color": "#8b5cf6",
                "role": "Pipelines • IaC • Tracing",
                "used_in": "Maersk • Multi-Cloud",
                "usage": "Managing Bitbucket Pipelines, Terraform infrastructure as code, Prometheus alerts, and OpenTelemetry distributed tracing."
            },
        ]
    }
]


@never_cache
def index(request):
    """Render the full portfolio website."""
    db_projects = list(Project.objects.all())
    projects = db_projects if db_projects else DEFAULT_PROJECTS
    total_tools = sum(len(g['tools']) for g in TOOL_STACK)

    context = {
        'static_v': STATIC_VERSION,
        'total_tools': total_tools,
        'whatsapp_number': re.sub(r'\D', '', getattr(settings, 'WHATSAPP_NUMBER', '') or ''),
        'profile': {
            'name': 'Pranjal Shukla',
            'role': 'Senior Python Backend, DevOps, Cloud & GenAI Engineer',
            'email': 'pranjalshuklaji2002@gmail.com',
            'github': 'https://github.com/Pranjal7879',
            'portfolio_url': 'http://localhost:8000'
        },
        'projects': projects,
        'tool_stack': TOOL_STACK,
    }
    return render(request, 'portfolio/index.html', context)


@staff_member_required(login_url='/admin/login/')
def inquiries_view(request):
    """Protected dashboard listing all contact inquiries with WhatsApp & email actions."""
    inquiries = list(ContactMessage.objects.all())
    for item in inquiries:
        digits = re.sub(r'\D', '', item.phone or '')
        if len(digits) == 10:
            digits = f"91{digits}"
        item.wa_digits = digits

    done_count = sum(1 for item in inquiries if item.is_processed)
    return render(request, 'portfolio/inquiries.html', {
        'inquiries': inquiries,
        'total_count': len(inquiries),
        'done_count': done_count,
        'pending_count': len(inquiries) - done_count,
    })


@staff_member_required(login_url='/admin/login/')
@require_http_methods(["POST"])
def toggle_inquiry_status(request, inquiry_id):
    """Toggle processed state of a contact inquiry."""
    inquiry = get_object_or_404(ContactMessage, pk=inquiry_id)
    inquiry.is_processed = not inquiry.is_processed
    inquiry.save(update_fields=['is_processed'])
    return redirect('portfolio:inquiries')


@csrf_exempt
@require_http_methods(["POST"])
def contact_api(request):
    """Handle direct contact inquiries, persist to database and dispatch notifications."""
    try:
        if request.content_type == 'application/json':
            data = json.loads(request.body)
            name = data.get('name', '').strip()
            email = data.get('email', '').strip()
            country_code = str(data.get('country_code', '+91')).strip() or '+91'
            phone = data.get('phone', '').strip()
            subject = data.get('subject', '').strip()
            message = data.get('message', '').strip()
        else:
            name = request.POST.get('name', '').strip()
            email = request.POST.get('email', '').strip()
            country_code = request.POST.get('country_code', '+91').strip() or '+91'
            phone = request.POST.get('phone', '').strip()
            subject = request.POST.get('subject', '').strip()
            message = request.POST.get('message', '').strip()

        if not name or not email or not phone or not message:
            return JsonResponse({'success': False, 'error': 'Name, email, phone number, and message are required.'}, status=400)

        if not re.fullmatch(r'\+\d{1,4}', country_code):
            return JsonResponse({'success': False, 'error': 'Please select a valid country code.'}, status=400)

        if not re.fullmatch(r'\d{10}', phone):
            return JsonResponse({'success': False, 'error': 'Please enter a valid 10-digit numeric phone number.'}, status=400)

        formatted_phone = f"{country_code} {phone}"

        inquiry = ContactMessage.objects.create(
            name=name,
            email=email,
            phone=formatted_phone,
            subject=subject or 'General Inquiry',
            message=message
        )

        email_sent = False
        email_error = None
        smtp_configured = bool(settings.EMAIL_HOST_USER and settings.EMAIL_HOST_PASSWORD)

        if smtp_configured:
            try:
                send_mail(
                    subject=f"[Portfolio Inquiry #{inquiry.id}] {inquiry.subject}",
                    message=(
                        f"New portfolio inquiry received:\n\n"
                        f"From: {inquiry.name} <{inquiry.email}>\n"
                        f"Phone / WhatsApp: {inquiry.phone or 'Not provided'}\n"
                        f"Topic: {inquiry.subject}\n\n"
                        f"Message:\n{inquiry.message}\n"
                    ),
                    from_email=settings.DEFAULT_FROM_EMAIL,
                    recipient_list=['pranjalshuklaji2002@gmail.com'],
                    fail_silently=False,
                )
                inquiry.is_processed = True
                inquiry.save(update_fields=['is_processed'])
                email_sent = True
            except Exception as mail_exc:
                email_error = str(mail_exc)

        whatsapp_sent = False
        cmb_phone = getattr(settings, 'CALLMEBOT_PHONE', '')
        cmb_key = getattr(settings, 'CALLMEBOT_APIKEY', '')
        if cmb_phone and cmb_key:
            try:
                wa_text = (
                    f"New Portfolio Inquiry #{inquiry.id}\n"
                    f"Name: {inquiry.name}\n"
                    f"Email: {inquiry.email}\n"
                    f"Phone: {inquiry.phone or 'N/A'}\n"
                    f"Topic: {inquiry.subject}\n"
                    f"Msg: {inquiry.message[:300]}"
                )
                wa_url = (
                    f"https://api.callmebot.com/whatsapp.php?"
                    f"phone={urllib.parse.quote(cmb_phone)}"
                    f"&text={urllib.parse.quote(wa_text)}"
                    f"&apikey={urllib.parse.quote(cmb_key)}"
                )
                urllib.request.urlopen(wa_url, timeout=5).read()
                whatsapp_sent = True
            except Exception:
                whatsapp_sent = False

        return JsonResponse({
            'success': True,
            'inquiry_id': inquiry.id,
            'email_sent': email_sent,
            'whatsapp_sent': whatsapp_sent,
            'smtp_configured': smtp_configured,
            'email_error': email_error,
            'message': (
                f"Inquiry #{inquiry.id} saved and emailed to pranjalshuklaji2002@gmail.com."
                if email_sent
                else f"Inquiry #{inquiry.id} saved in Django database."
            )
        })

    except Exception as e:
        return JsonResponse({'success': False, 'error': str(e)}, status=500)


def profile_api(request):
    """Return JSON profile information."""
    data = {
        "name": "Pranjal Shukla",
        "role": "Senior Python Backend, DevOps, Cloud & GenAI Engineer",
        "email": "pranjalshuklaji2002@gmail.com",
        "github": "https://github.com/Pranjal7879",
        "skills": [
            "Python 3.12+", "AsyncIO", "FastAPI", "Django", "Flask", "System Design (HLD/LLD)",
            "Apache Kafka", "Offset Explorer", "Temporal.io", "Celery", "RabbitMQ",
            "PostgreSQL", "pgvector", "MongoDB", "Apache Cassandra", "MySQL", "Redis", "Valkey", "DBeaver",
            "LangGraph", "LangChain", "Hybrid RAG", "Pinecone", "ChromaDB", "Milvus",
            "OpenAI Whisper AI", "Guardrails & Evals", "AWS Bedrock", "Vertex AI", "Azure OpenAI",
            "Docker", "Kubernetes", "Terraform", "Jenkins", "GitLab CI", "Bitbucket Pipelines",
            "AWS", "GCP", "Azure", "OpenTelemetry", "Prometheus", "NETCONF/YANG", "FFmpeg", "PyTorch"
        ],
        "framework": "Django 4.2",
        "status": "Available for Opportunities"
    }
    return JsonResponse(data)
