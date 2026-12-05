/**
 * Pranjal Shukla — Solutions Architect, Python Backend & GenAI Portfolio
 * Interactive Frontend Controller
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initMobileMenu();
  initSectionRail();
  initHeroCopyEmail();
  initToolingInteractions();
  initProjectModal();
  initLabModeTabs();
  initPlaygroundPresets();
  initPipelineRunner();
  initStreamingSimulator();
  initTemporalSimulator();
  initContactForm();
});

/* ==========================================================================
   THEME SWITCHER: DARK & LIGHT THEME TOGGLE
   ========================================================================== */
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  if (!toggleBtn) return;

  const savedTheme = localStorage.getItem('pranjal_theme') || 'dark';
  applyTheme(savedTheme);

  toggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('pranjal_theme', theme);
}

/* ==========================================================================
   MOBILE NAVIGATION DRAWER
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-nav-drawer');
  if (!toggleBtn || !drawer) return;

  const closeDrawer = () => {
    drawer.classList.remove('open');
    toggleBtn.setAttribute('aria-expanded', 'false');
  };

  toggleBtn.addEventListener('click', () => {
    const isOpen = drawer.classList.toggle('open');
    toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  drawer.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });
}

/* ==========================================================================
   LEFT FLOATING SECTION RAIL SCROLL SPY
   ========================================================================== */
function initSectionRail() {
  const railItems = document.querySelectorAll('.rail-item');
  if (!railItems.length) return;

  const sectionIds = Array.from(railItems).map(item => item.dataset.section);
  const updateActive = () => {
    const scrollPos = window.scrollY + 220;
    let current = sectionIds[0];
    sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= scrollPos) {
        current = id;
      }
    });
    railItems.forEach(item => {
      item.classList.toggle('active', item.dataset.section === current);
    });
  };

  window.addEventListener('scroll', updateActive, { passive: true });
  updateActive();
}

/* ==========================================================================
   HERO COPY EMAIL BUTTON
   ========================================================================== */
function initHeroCopyEmail() {
  const btn = document.getElementById('hero-copy-email');
  if (!btn) return;
  btn.addEventListener('click', () => {
    navigator.clipboard.writeText('pranjalshuklaji2002@gmail.com').then(() => {
      btn.textContent = 'Copied!';
      setTimeout(() => { btn.textContent = 'Copy Email'; }, 2000);
    }).catch(() => {
      alert('Email: pranjalshuklaji2002@gmail.com');
    });
  });
}

/* ==========================================================================
   FIGMA TOOL TILES: SPOTLIGHT + CATEGORY FILTER + SEARCH + EXPANDED MODE
   ========================================================================== */
function initToolingInteractions() {
  const tiles = document.querySelectorAll('.figma-tool-tile');
  const pills = document.querySelectorAll('.filter-pill');
  const searchInput = document.getElementById('tool-search-input');
  const sections = document.querySelectorAll('.tool-layer-section');
  const emptyState = document.getElementById('tooling-empty-state');
  const toggleViewBtn = document.getElementById('toggle-usage-view');
  const container = document.getElementById('figma-tools-container');

  const spotlightIcon = document.getElementById('spotlight-icon');
  const spotlightName = document.getElementById('spotlight-name');
  const spotlightRole = document.getElementById('spotlight-role');
  const spotlightUsedIn = document.getElementById('spotlight-usedin');
  const spotlightUsage = document.getElementById('spotlight-usage');

  const updateSpotlight = (tile) => {
    tiles.forEach(t => t.classList.remove('active'));
    tile.classList.add('active');
    if (spotlightIcon) {
      spotlightIcon.textContent = tile.dataset.short || '';
      spotlightIcon.style.setProperty('--tile-color', tile.dataset.color || '#12f7d6');
    }
    if (spotlightName) spotlightName.textContent = tile.dataset.name || '';
    if (spotlightRole) spotlightRole.textContent = tile.dataset.role || '';
    if (spotlightUsedIn) spotlightUsedIn.textContent = `Used in: ${tile.dataset.usedin || 'Production'}`;
    if (spotlightUsage) spotlightUsage.textContent = tile.dataset.usage || '';
  };

  tiles.forEach(tile => {
    tile.addEventListener('click', () => updateSpotlight(tile));
    tile.addEventListener('mouseenter', () => updateSpotlight(tile));
  });

  if (toggleViewBtn && container) {
    toggleViewBtn.addEventListener('click', () => {
      const expanded = container.classList.toggle('expanded-usage');
      toggleViewBtn.classList.toggle('active', expanded);
      toggleViewBtn.textContent = expanded ? 'Compact Icon Grid' : 'Show All Usage Details';
    });
  }

  let activeCategory = 'all';
  const applyFilters = () => {
    const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
    let visibleSections = 0;

    sections.forEach(sec => {
      const catOk = activeCategory === 'all' || sec.dataset.category === activeCategory;
      if (!catOk) {
        sec.style.display = 'none';
        return;
      }

      const secTiles = sec.querySelectorAll('.figma-tool-tile');
      let visibleTiles = 0;
      secTiles.forEach(tile => {
        const text = tile.dataset.toolText || '';
        const match = !query || text.includes(query);
        tile.style.display = match ? 'flex' : 'none';
        if (match) visibleTiles++;
      });

      if (visibleTiles > 0) {
        sec.style.display = 'block';
        visibleSections++;
      } else {
        sec.style.display = 'none';
      }
    });

    if (emptyState) {
      emptyState.style.display = visibleSections === 0 ? 'block' : 'none';
    }
  };

  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeCategory = pill.dataset.filter || 'all';
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }
}

/* ==========================================================================
   PROJECT CASE STUDY MODAL
   ========================================================================== */
function initProjectModal() {
  const dataEl = document.getElementById('projects-data');
  const overlay = document.getElementById('case-modal-overlay');
  const closeBtn = document.getElementById('modal-close-btn');
  const discussBtn = document.getElementById('modal-discuss-btn');
  if (!dataEl || !overlay) return;

  let projects = [];
  try {
    projects = JSON.parse(dataEl.textContent);
  } catch (e) {
    console.error('Failed to parse projects JSON:', e);
    return;
  }

  const companyBadge = document.getElementById('modal-company-badge');
  const domainEl = document.getElementById('modal-domain');
  const titleEl = document.getElementById('modal-project-title');
  const summaryEl = document.getElementById('modal-project-summary');
  const featuresEl = document.getElementById('modal-project-features');
  const tagsEl = document.getElementById('modal-project-tags');
  const statEl = document.getElementById('modal-project-stat');

  const openModal = (idx) => {
    const project = projects[idx];
    if (!project) return;

    companyBadge.className = `company-badge ${project.company_badge_class || ''}`;
    companyBadge.textContent = project.company;
    domainEl.textContent = project.domain;
    titleEl.textContent = project.title;
    summaryEl.textContent = project.summary;
    statEl.textContent = project.highlight_stat;

    featuresEl.innerHTML = '';
    (project.features || []).forEach(feat => {
      const li = document.createElement('li');
      li.textContent = feat;
      featuresEl.appendChild(li);
    });

    tagsEl.innerHTML = '';
    (project.tech_stack || []).forEach(tag => {
      const span = document.createElement('span');
      span.textContent = tag;
      tagsEl.appendChild(span);
    });

    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.figma-project-card, .project-modal-trigger').forEach(el => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = parseInt(el.dataset.projectIdx, 10);
      if (!Number.isNaN(idx)) openModal(idx);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (discussBtn) discussBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) closeModal();
  });
}

/* ==========================================================================
   UNIFIED SYSTEMS LAB MODE TABS
   ========================================================================== */
function initLabModeTabs() {
  const modeTabs = document.querySelectorAll('.lab-mode-tab');
  const panels = document.querySelectorAll('.lab-panel');

  const switchLab = (labKey) => {
    modeTabs.forEach(t => {
      const isActive = t.dataset.lab === labKey;
      t.classList.toggle('active', isActive);
      t.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
    panels.forEach(p => {
      p.classList.toggle('active', p.id === `lab-panel-${labKey}`);
    });
  };

  modeTabs.forEach(tab => {
    tab.addEventListener('click', () => switchLab(tab.dataset.lab));
  });

  if (window.location.hash === '#temporal-playground') {
    switchLab('temporal');
  }
}

/* ==========================================================================
   SHARED STEP RUNNER HELPER
   ========================================================================== */
async function runStepSequence({ nodesSelector, consoleEl, stepsLogs, finalHtml }) {
  consoleEl.innerHTML = '';
  const nodes = document.querySelectorAll(`${nodesSelector} .node-step`);
  const lines = document.querySelectorAll(`${nodesSelector} .connector-line`);

  nodes.forEach(n => n.classList.remove('active', 'completed'));
  lines.forEach(l => l.classList.remove('active'));

  for (let i = 0; i < nodes.length; i++) {
    if (i > 0 && lines[i - 1]) {
      lines[i - 1].classList.add('active');
    }
    nodes[i].classList.add('active');
    if (i > 0) {
      nodes[i - 1].classList.remove('active');
      nodes[i - 1].classList.add('completed');
    }
    if (stepsLogs[i]) {
      const logEntry = document.createElement('div');
      logEntry.className = 'log-line text-info';
      logEntry.textContent = stepsLogs[i];
      consoleEl.appendChild(logEntry);
      consoleEl.scrollTop = consoleEl.scrollHeight;
    }
    await sleep(320);
  }

  if (nodes.length > 0) {
    nodes[nodes.length - 1].classList.remove('active');
    nodes[nodes.length - 1].classList.add('completed');
  }

  for (let j = nodes.length; j < stepsLogs.length; j++) {
    const extraLog = document.createElement('div');
    extraLog.className = 'log-line text-info';
    extraLog.textContent = stepsLogs[j];
    consoleEl.appendChild(extraLog);
    consoleEl.scrollTop = consoleEl.scrollHeight;
    await sleep(150);
  }

  const finalLog = document.createElement('div');
  finalLog.className = 'log-line text-success';
  finalLog.innerHTML = finalHtml;
  consoleEl.appendChild(finalLog);
  consoleEl.scrollTop = consoleEl.scrollHeight;
}

function updateNodesUI(containerSelector, steps) {
  const nodes = document.querySelectorAll(`${containerSelector} .node-step`);
  steps.forEach((step, idx) => {
    if (nodes[idx]) {
      const nameEl = nodes[idx].querySelector('.step-name');
      const subEl = nodes[idx].querySelector('.step-sub');
      const iconEl = nodes[idx].querySelector('.step-icon');
      if (nameEl) nameEl.textContent = step.name;
      if (subEl) subEl.textContent = step.sub;
      if (iconEl) iconEl.textContent = step.icon;
    }
  });
}

/* ==========================================================================
   1. LANGGRAPH & RAG SIMULATOR
   ========================================================================== */
const SCENARIOS = {
  rag: {
    query: "Retrieve quarterly revenue trends and check vector store for anomalous expenditure signals.",
    steps: [
      { name: "Query Router", sub: "Hybrid Classifier", icon: "🎯" },
      { name: "Embeddings", sub: "text-embedding-3", icon: "🔢" },
      { name: "Vector Search", sub: "Pinecone / Chroma", icon: "🗄️" },
      { name: "Re-Ranking", sub: "Cohere Cross-Encoder", icon: "⚡" },
      { name: "Context Assembly", sub: "AWS Bedrock Claude", icon: "✨" }
    ],
    logs: [
      "[Router] Classified incoming request as Financial Analysis with Valkey cache check (MISS).",
      "[Embedding Engine] Generating 3072-dim dense vector representation...",
      "[ChromaDB/Pinecone] Hybrid query executed (Dense cosine + BM25 keyword matching).",
      "[Re-Ranker] Cohere model ranked top-12 context chunks (Score threshold: >0.87).",
      "[RAG Context] Synthesizing 2,450 tokens with AWS Bedrock & caching answer in Redis.",
      "[Response Ready] Completed in 38ms with 99.4% factual confidence."
    ],
    telemetry: {
      recall: "99.4%",
      similarity: "0.942",
      latency: "38 ms",
      tokens: "420 tokens",
      hops: "3 nodes",
      cloud: "AWS Bedrock / S3"
    }
  },
  langgraph: {
    query: "Autonomous code review agent: Scan repository, identify N+1 query patterns, and write unit tests.",
    steps: [
      { name: "Supervisor Agent", sub: "LangGraph State", icon: "👑" },
      { name: "Code Analyzer", sub: "AST & LLM parser", icon: "🔎" },
      { name: "DB Inspector", sub: "PostgreSQL trace", icon: "💾" },
      { name: "Critic Loop", sub: "Self-Reflection", icon: "🕸️" },
      { name: "Patch & Tests", sub: "Pytest Generator", icon: "✅" }
    ],
    logs: [
      "[LangGraph Supervisor] Initialized StateGraph(workers=['analyzer', 'critic', 'coder']).",
      "[Worker: Analyzer] Discovered ORM query pattern in UserRepo with potential N+1.",
      "[Worker: Critic] Evaluating suggested eager-loading optimization...",
      "[LangGraph Edge] Condition passed: No regression detected. Moving to Test Generator.",
      "[Worker: Pytest Coder] Generated 4 async test fixtures validating prefetch_related.",
      "[State Checkpoint] Persisted graph state to Valkey/Redis. Agent workflow finalized."
    ],
    telemetry: {
      recall: "100%",
      similarity: "0.985",
      latency: "76 ms",
      tokens: "850 tokens",
      hops: "5 state hops",
      cloud: "GCP Cloud Run / Valkey"
    }
  },
  multicloud: {
    query: "High-volume stream: Ingest 50,000 telemetry events, embed into Milvus, replicate across Azure and AWS.",
    steps: [
      { name: "Kafka Ingest", sub: "Python AsyncIO", icon: "⚡" },
      { name: "Batch Embed", sub: "PyTorch worker pool", icon: "🧠" },
      { name: "Vector Index", sub: "Milvus Cluster", icon: "🗄️" },
      { name: "Cloud Sync", sub: "Azure Cosmos + AWS", icon: "☁️" },
      { name: "Observability", sub: "OpenTelemetry", icon: "📊" }
    ],
    logs: [
      "[Kafka Consumer] AsyncIO batch consumer fetched 5,000 events from partition 0.",
      "[Celery Worker Pool] Distributed batch tensor embedding calculation across GPU instances.",
      "[Milvus Vector DB] Bulk inserted 5,000 embeddings (HNSW index built).",
      "[Multi-Cloud Sync] Cross-replicated to AWS S3 and Azure Blob with zero packet loss.",
      "[Metrics Pipeline] OpenTelemetry exported span data to Prometheus in 18ms.",
      "[System Health] All clusters nominal, 0 dropped packets."
    ],
    telemetry: {
      recall: "99.8%",
      similarity: "0.961",
      latency: "24 ms",
      tokens: "N/A (Stream)",
      hops: "4 workers",
      cloud: "AWS + Azure + GCP"
    }
  }
};

let currentScenarioKey = 'rag';

function initPlaygroundPresets() {
  const presetButtons = document.querySelectorAll('.preset-btn:not(.temporal-preset-btn):not(.stream-preset-btn)');
  const queryInput = document.getElementById('demo-query-input');

  presetButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      presetButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const preset = btn.dataset.preset;
      currentScenarioKey = preset;
      if (SCENARIOS[preset]) {
        queryInput.value = SCENARIOS[preset].query;
        updateNodesUI('#workflow-nodes', SCENARIOS[preset].steps);
      }
    });
  });
}

function initPipelineRunner() {
  const runBtn = document.getElementById('run-pipeline-btn');
  const btnText = document.getElementById('run-btn-text');
  const spinner = document.getElementById('pipeline-spinner');
  const consoleLogs = document.getElementById('console-logs');
  if (!runBtn) return;

  runBtn.addEventListener('click', async () => {
    runBtn.disabled = true;
    btnText.textContent = 'Running...';
    spinner.style.display = 'inline-block';

    const scenario = SCENARIOS[currentScenarioKey] || SCENARIOS.rag;
    await runStepSequence({
      nodesSelector: '#workflow-nodes',
      consoleEl: consoleLogs,
      stepsLogs: scenario.logs,
      finalHtml: `<strong>[SUCCESS]</strong> Pipeline execution finished cleanly for: "${document.getElementById('demo-query-input').value}"`
    });

    document.getElementById('metric-recall').textContent = scenario.telemetry.recall;
    document.getElementById('metric-similarity').textContent = scenario.telemetry.similarity;
    document.getElementById('metric-latency').textContent = scenario.telemetry.latency;
    document.getElementById('metric-tokens').textContent = scenario.telemetry.tokens;
    document.getElementById('metric-hops').textContent = scenario.telemetry.hops;
    document.getElementById('metric-cloud').textContent = scenario.telemetry.cloud;

    btnText.textContent = 'Execute AI Pipeline';
    spinner.style.display = 'none';
    runBtn.disabled = false;
  });
}

/* ==========================================================================
   2. KAFKA STREAMING & MULTI-CLOUD SIMULATOR
   ========================================================================== */
const STREAM_SCENARIOS = {
  kafka: {
    input: "Stream: kafka://telemetry.network.events (partitions=12, group='helios-consumers')",
    steps: [
      { name: "Kafka Ingress", sub: "20k+ events/sec", icon: "⚡" },
      { name: "Offset Explorer", sub: "Lag & Partition Check", icon: "🧭" },
      { name: "Valkey / Redis", sub: "State & Mutex", icon: "🔒" },
      { name: "K8s Worker Fleet", sub: "HPA Autoscaling", icon: "☸️" },
      { name: "Multi-Cloud Sync", sub: "AWS / GCP / Azure", icon: "☁️" }
    ],
    logs: [
      "[Kafka Producer] Published 21,400 telemetry payloads across 12 partitions (Snappy compression).",
      "[Offset Explorer] Partition audit: consumer group 'helios-consumers' lag = 0 offsets (11ms).",
      "[Valkey Cluster] Atomic device lock & deduplication cache hit ratio: 96.8%.",
      "[Kubernetes HPA] Scaled FastAPI AsyncIO consumer pods from 12 to 24 replicas cleanly.",
      "[Multi-Cloud] Replicated snapshots to PostgreSQL RDS (AWS) and Cloud SQL (GCP)."
    ],
    telemetry: {
      throughput: "21,400 msg/s",
      lag: "0 offsets (11ms)",
      cache: "96.8% (Valkey)",
      pods: "24 / 24 Ready",
      cicd: "Bitbucket + GitLab Pass",
      cloud: "AWS + GCP + Azure"
    }
  },
  k8s: {
    input: "Rollout: canary_deploy(service='ultron-api', strategy='blue-green', clouds=['AWS-EKS', 'GCP-GKE', 'Azure-AKS'])",
    steps: [
      { name: "Jenkins / GitLab", sub: "Pytest & Scan", icon: "🛠️" },
      { name: "Docker Build", sub: "Multi-stage Image", icon: "🐳" },
      { name: "K8s Canary 10%", sub: "Health Probes", icon: "☸️" },
      { name: "OpenTelemetry", sub: "P99 Trace Gate", icon: "📈" },
      { name: "Global Promote", sub: "100% Traffic Shift", icon: "🌐" }
    ],
    logs: [
      "[Jenkins / GitLab CI] Executed 184 Pytest async contracts + SAST container scan: PASSED.",
      "[Docker BuildKit] Built slim Python 3.12 runtime image (142MB) and pushed to registry.",
      "[Kubernetes] Canary pods scheduled across AWS EKS & Azure AKS; readiness probes 200 OK.",
      "[OpenTelemetry] P99 latency measured at 19ms with 0.00% 5xx error budget burn.",
      "[Argo / Traffic Shift] Promoted rollout to 100% across AWS, GCP, and Azure clusters."
    ],
    telemetry: {
      throughput: "14,800 req/s",
      lag: "N/A (Sync API)",
      cache: "94.2% (Redis)",
      pods: "36 / 36 Healthy",
      cicd: "Jenkins + GitLab Pass",
      cloud: "EKS + GKE + AKS"
    }
  },
  valkey: {
    input: "Burst: celery_worker_pool.map(task='transcode_and_embed', items=1200, broker='valkey://cluster')",
    steps: [
      { name: "FastAPI Enqueue", sub: "Chunked S3 Refs", icon: "📥" },
      { name: "Valkey Broker", sub: "Sub-ms Dispatch", icon: "⚡" },
      { name: "Celery Workers", sub: "Parallel GPU/CPU", icon: "⚙️" },
      { name: "Whisper + FFmpeg", sub: "ASR & 4K Stitch", icon: "🎞️" },
      { name: "DLQ & Audit", sub: "PostgreSQL Commit", icon: "✅" }
    ],
    logs: [
      "[FastAPI] Validated 1,200 media & embedding jobs via Pydantic v2 in 9ms.",
      "[Valkey Broker] Dispatched batches to 16 Celery worker queues with priority routing.",
      "[Celery Pool] GPU workers executed Whisper AI ASR + PyTorch embeddings concurrently.",
      "[FFmpeg Pipeline] Normalized audio (-14 LUFS) and streamed final outputs to AWS S3.",
      "[Audit Log] Committed completion receipts to PostgreSQL with 0 tasks sent to DLQ."
    ],
    telemetry: {
      throughput: "1,200 jobs / 18s",
      lag: "0 DLQ messages",
      cache: "98.1% (Valkey)",
      pods: "16 GPU/CPU Workers",
      cicd: "Docker Compose / K8s",
      cloud: "AWS ECS + S3"
    }
  }
};

let currentStreamKey = 'kafka';

function initStreamingSimulator() {
  const presetButtons = document.querySelectorAll('.stream-preset-btn');
  const streamInput = document.getElementById('stream-input');
  const runBtn = document.getElementById('run-stream-btn');
  const btnText = document.getElementById('stream-btn-text');
  const spinner = document.getElementById('stream-spinner');
  const consoleLogs = document.getElementById('stream-console-logs');
  if (!runBtn) return;

  presetButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      presetButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const preset = btn.dataset.spreset;
      currentStreamKey = preset;
      if (STREAM_SCENARIOS[preset]) {
        streamInput.value = STREAM_SCENARIOS[preset].input;
        updateNodesUI('#stream-workflow-nodes', STREAM_SCENARIOS[preset].steps);
      }
    });
  });

  runBtn.addEventListener('click', async () => {
    runBtn.disabled = true;
    btnText.textContent = 'Simulating Flow...';
    spinner.style.display = 'inline-block';

    const scenario = STREAM_SCENARIOS[currentStreamKey] || STREAM_SCENARIOS.kafka;
    await runStepSequence({
      nodesSelector: '#stream-workflow-nodes',
      consoleEl: consoleLogs,
      stepsLogs: scenario.logs,
      finalHtml: `<strong>[SYSTEM NOMINAL]</strong> Architecture flow verified for: "${streamInput.value}"`
    });

    document.getElementById('smetric-throughput').textContent = scenario.telemetry.throughput;
    document.getElementById('smetric-lag').textContent = scenario.telemetry.lag;
    document.getElementById('smetric-cache').textContent = scenario.telemetry.cache;
    document.getElementById('smetric-pods').textContent = scenario.telemetry.pods;
    document.getElementById('smetric-cicd').textContent = scenario.telemetry.cicd;
    document.getElementById('smetric-cloud').textContent = scenario.telemetry.cloud;

    btnText.textContent = 'Simulate Architecture Flow';
    spinner.style.display = 'none';
    runBtn.disabled = false;
  });
}

/* ==========================================================================
   3. TEMPORAL.IO WORKFLOWS SIMULATOR
   ========================================================================== */
const TEMPORAL_SCENARIOS = {
  barclays: {
    signature: "Workflow: NetworkDeviceProvisioningWorkflow(device_id='LON-CORE-SW-04', tenant='Barclays-UK')",
    steps: [
      { name: "Validate Intent", sub: "Policy & Schema", icon: "📋" },
      { name: "Acquire Mutex", sub: "Redis / Valkey", icon: "🔒" },
      { name: "Deploy Config", sub: "NETCONF Push (Retry)", icon: "⚙️" },
      { name: "BGP Telemetry", sub: "Convergence Check", icon: "🩺" },
      { name: "Emit Event", sub: "Kafka Sink & Release", icon: "📢" }
    ],
    logs: [
      "[Temporal Cluster] WorkflowExecutionStarted: WorkflowId='wf-barclays-ultron-9482', RunId='c4a2-9901-8bf3'.",
      "[Activity: validate_intent] Scheduled & Started on worker pool (python-worker-01). Result: SUCCESS (18ms).",
      "[Activity: acquire_mutex] Distributed Valkey lock acquired: key='lock:device:LON-CORE-SW-04' (TTL=300s).",
      "[Activity: deploy_config] Attempt 1: Connection timed out. Temporal RetryPolicy applying 200ms exponential backoff...",
      "[Activity: deploy_config] Attempt 2: NETCONF payload committed successfully (Transaction #991024).",
      "[Activity: verify_bgp] Heartbeat sent. BGP peer established, routes converged in 84ms.",
      "[Activity: emit_audit_event] Produced 'network.provisioned' event to Apache Kafka topic. Released Valkey mutex.",
      "[Workflow] Completed deterministically. 16 history events written to PostgreSQL persistence."
    ],
    telemetry: {
      status: "COMPLETED",
      wfid: "wf-ultron-9482",
      queue: "network-provisioning-queue",
      events: "16 events",
      retries: "1 Retry (Backoff 200ms)",
      determinism: "100% Deterministic (4ms)"
    }
  },
  maersk: {
    signature: "Workflow: GlobalSwitchRolloutWorkflow(terminals=['Rotterdam', 'Singapore', 'Los-Angeles'], fleet_id='APM-09')",
    steps: [
      { name: "Inventory Sync", sub: "Kafka State", icon: "📦" },
      { name: "Pre-Flight Health", sub: "SNMP Probe", icon: "🔍" },
      { name: "Batch Deploy", sub: "Parallel Activities", icon: "🚀" },
      { name: "Saga Verification", sub: "Zero Packet Loss", icon: "🛡️" },
      { name: "State Checkpoint", sub: "Temporal Server", icon: "💾" }
    ],
    logs: [
      "[Temporal Cluster] WorkflowExecutionStarted: GlobalSwitchRolloutWorkflow across 3 global logistics terminals.",
      "[Activity: sync_inventory] Queried Kafka topic 'terminal.inventory' via Offset Explorer. 48 switches targeted.",
      "[Activity: preflight_health] Parallel SNMP health checks returned 100% green status across Rotterdam & Singapore.",
      "[Activity: batch_deploy] Temporal executed 3 child activity batches in parallel across worker pools.",
      "[Saga Compensation Check] No failures observed. Compensation rollback triggers bypassed.",
      "[Workflow] State machine completed. 0 dropped packets reported across maritime terminals."
    ],
    telemetry: {
      status: "COMPLETED",
      wfid: "wf-maersk-helios-8104",
      queue: "maersk-rollout-queue",
      events: "24 events",
      retries: "0 Retries (Clean Run)",
      determinism: "100% Deterministic (6ms)"
    }
  },
  tribute: {
    signature: "Workflow: TributeMediaRenderWorkflow(tribute_id='trib_9921_anniversary', speakers=6, resolution='4K')",
    steps: [
      { name: "Extract Audio", sub: "FastAPI / S3", icon: "🎵" },
      { name: "Whisper AI ASR", sub: "Word-level Timestamps", icon: "🎙️" },
      { name: "Video Transcode", sub: "FFmpeg Multi-thread", icon: "🎞️" },
      { name: "Audio Normalization", sub: "Celery Workers", icon: "🎚️" },
      { name: "Composite & S3", sub: "AWS S3 Upload", icon: "✨" }
    ],
    logs: [
      "[Temporal Cluster] WorkflowExecutionStarted: TributeMediaRenderWorkflow(tribute_id='trib_9921').",
      "[Activity: extract_audio] Audio stream extracted from 6 video submissions (AWS S3 stream).",
      "[Activity: whisper_transcribe] OpenAI Whisper AI generated word-level subtitle alignment in 120ms.",
      "[Activity: parallel_ffmpeg] Celery workers scheduled 6 parallel transcoding tasks with GPU acceleration.",
      "[Activity: audio_normalize] Applied loudness normalization (LUFS: -14) and seamless cross-fades.",
      "[Activity: s3_upload] 4K video render assembled, watermarked, and uploaded to AWS S3 bucket. Pre-signed URL generated."
    ],
    telemetry: {
      status: "COMPLETED",
      wfid: "wf-tribute-render-3011",
      queue: "media-render-queue",
      events: "18 events",
      retries: "0 Retries (GPU nominal)",
      determinism: "100% Deterministic (3ms)"
    }
  }
};

let currentTemporalKey = 'barclays';

function initTemporalSimulator() {
  const presetButtons = document.querySelectorAll('.temporal-preset-btn');
  const workflowInput = document.getElementById('temporal-workflow-input');
  const runBtn = document.getElementById('run-temporal-btn');
  const btnText = document.getElementById('temporal-btn-text');
  const spinner = document.getElementById('temporal-spinner');
  const consoleLogs = document.getElementById('temporal-console-logs');
  if (!runBtn) return;

  presetButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      presetButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const preset = btn.dataset.tpreset;
      currentTemporalKey = preset;
      if (TEMPORAL_SCENARIOS[preset]) {
        workflowInput.value = TEMPORAL_SCENARIOS[preset].signature;
        updateNodesUI('#temporal-workflow-nodes', TEMPORAL_SCENARIOS[preset].steps);
      }
    });
  });

  runBtn.addEventListener('click', async () => {
    runBtn.disabled = true;
    btnText.textContent = 'Running Temporal Engine...';
    spinner.style.display = 'inline-block';

    const scenario = TEMPORAL_SCENARIOS[currentTemporalKey] || TEMPORAL_SCENARIOS.barclays;
    await runStepSequence({
      nodesSelector: '#temporal-workflow-nodes',
      consoleEl: consoleLogs,
      stepsLogs: scenario.logs,
      finalHtml: `<strong>[TEMPORAL SUCCESS]</strong> Workflow completed deterministically: "${workflowInput.value}"`
    });

    document.getElementById('tmetric-status').textContent = scenario.telemetry.status;
    document.getElementById('tmetric-wfid').textContent = scenario.telemetry.wfid;
    document.getElementById('tmetric-queue').textContent = scenario.telemetry.queue;
    document.getElementById('tmetric-events').textContent = scenario.telemetry.events;
    document.getElementById('tmetric-retries').textContent = scenario.telemetry.retries;
    document.getElementById('tmetric-determinism').textContent = scenario.telemetry.determinism;

    btnText.textContent = 'Execute Temporal Workflow';
    spinner.style.display = 'none';
    runBtn.disabled = false;
  });
}

/* ==========================================================================
   DIRECT CONTACT FORM & EMAIL DELIVERY
   ========================================================================== */
function showToast(title, desc) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast-banner';
  toast.innerHTML = `
    <span class="toast-icon">✓</span>
    <div>
      <div class="toast-title">${title}</div>
      ${desc ? `<div class="toast-desc">${desc}</div>` : ''}
    </div>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-hide');
    setTimeout(() => toast.remove(), 260);
  }, 4500);
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  const phoneInput = document.getElementById('contact-phone');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const statusMsg = document.getElementById('form-status-msg');
  const submitBtn = document.getElementById('contact-submit-btn');
  const btnLabel = document.getElementById('contact-btn-label');

  if (phoneInput) {
    phoneInput.addEventListener('input', () => {
      const digitsOnly = phoneInput.value.replace(/\D/g, '').slice(0, 10);
      if (phoneInput.value !== digitsOnly) {
        phoneInput.value = digitsOnly;
      }
    });
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const email = 'pranjalshuklaji2002@gmail.com';
      navigator.clipboard.writeText(email).then(() => {
        copyEmailBtn.textContent = 'Copied!';
        setTimeout(() => { copyEmailBtn.textContent = 'Copy'; }, 2500);
      }).catch(() => {
        alert('Email: ' + email);
      });
    });
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (phoneInput) {
        phoneInput.value = phoneInput.value.replace(/\D/g, '').slice(0, 10);
        if (!/^\d{10}$/.test(phoneInput.value)) {
          statusMsg.style.display = 'block';
          statusMsg.style.color = '#ef4444';
          statusMsg.style.background = 'rgba(239, 68, 68, 0.12)';
          statusMsg.style.border = '1px solid rgba(239, 68, 68, 0.35)';
          statusMsg.style.padding = '0.75rem 1rem';
          statusMsg.style.borderRadius = '8px';
          statusMsg.textContent = 'Please enter a valid 10-digit mobile number.';
          phoneInput.focus();
          return;
        }
      }

      if (btnLabel) btnLabel.textContent = 'Sending...';
      if (submitBtn) submitBtn.disabled = true;

      const formData = new FormData(form);
      const csrfToken = form.querySelector('[name=csrfmiddlewaretoken]') ? form.querySelector('[name=csrfmiddlewaretoken]').value : '';

      try {
        const djangoRes = await fetch('/api/contact/', {
          method: 'POST',
          headers: { 'X-CSRFToken': csrfToken },
          body: formData
        });
        const djangoData = await djangoRes.json();
        if (!djangoRes.ok || !djangoData.success) {
          throw new Error(djangoData.error || 'Could not submit inquiry.');
        }

        if (!djangoData.email_sent) {
          fetch('https://formsubmit.co/ajax/pranjalshuklaji2002@gmail.com', {
            method: 'POST',
            headers: { 'Accept': 'application/json' },
            body: formData
          }).catch(() => {});
        }

        showToast(
          'Thanks for contacting!',
          'Pranjal will contact you soon.'
        );

        statusMsg.style.display = 'block';
        statusMsg.style.padding = '0.8rem 1rem';
        statusMsg.style.borderRadius = '8px';
        statusMsg.style.color = '#10b981';
        statusMsg.style.background = 'rgba(16, 185, 129, 0.12)';
        statusMsg.style.border = '1px solid rgba(16, 185, 129, 0.35)';
        statusMsg.innerHTML = '<strong>✓ Thanks for contacting!</strong> Pranjal will contact you soon.';
        form.reset();
      } catch (err) {
        statusMsg.style.display = 'block';
        statusMsg.style.color = '#ef4444';
        statusMsg.style.background = 'rgba(239, 68, 68, 0.12)';
        statusMsg.style.border = '1px solid rgba(239, 68, 68, 0.35)';
        statusMsg.style.padding = '0.75rem 1rem';
        statusMsg.style.borderRadius = '8px';
        statusMsg.textContent = 'Something went wrong while sending your message. Please try again.';
      } finally {
        if (btnLabel) btnLabel.textContent = 'Send Direct Inquiry to Pranjal';
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
