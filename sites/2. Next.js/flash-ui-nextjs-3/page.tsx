import React from 'react';
import './styles.css';

export default function Page() {
  return (
    <main className="min-h-screen">
      <div dangerouslySetInnerHTML={{ __html: `
<div class="site-wrapper">
    
    <!-- Top Nav Header -->
    <header>
      <div class="logo-container">
        <div class="brand-accent-box"></div>
        <div class="logo-text">AI_AGENT_ARSENAL //<span> v1.0</span></div>
      </div>
      
      <div class="nav-stats">
        <div class="nav-stat-item">
          <span class="status-dot"></span>
          <span>WEAPONS ACTIVE</span>
        </div>
        <div class="nav-stat-item">
          <span>REPO:</span>
          <span class="terminal-text">ai-agent-arsenal</span>
        </div>
      </div>
    </header>

    <!-- Hero Section -->
    <section class="hero-container">
      
      <div class="hero-text-panel">
        <div class="hero-eyebrow">THE OPERATOR’S AI TOOL ARMORY</div>
        <h1 class="hero-headline">
          THE AI AGENT<br>
          <span class="accent-stroke accent-cyan">ARSENAL</span>
        </h1>
        
        <p class="hero-subheadline">
          A tactical directory of CustomGPTs, Gemini Gems, AI Studio apps, prompt systems, fintech calculators, and operator-grade AI tools built for founders, brokers, and builders.
        </p>
        
        <p class="hero-microcopy">
          No bloated SaaS theater. No "AI will change everything" TED Talk fog machine. Just useful tools, sharp prompts, deployable workflows, and digital weapons for operators trying to make money, save time, and survive modern business chaos.
        </p>
        
        <div class="hero-ctas">
          <a href="#directory" class="btn-brutal btn-orange">Explore the Arsenal</a>
          <a href="https://github.com" target="_blank" class="btn-brutal btn-outline">View GitHub Repo</a>
        </div>
        
        <!-- Hero stats row -->
        <div class="hero-stats-grid">
          <div class="stat-block">
            <span class="stat-number">40+</span>
            <span class="stat-label">AI Tools</span>
          </div>
          <div class="stat-block">
            <span class="stat-number">6</span>
            <span class="stat-label">Platforms</span>
          </div>
          <div class="stat-block">
            <span class="stat-number">12</span>
            <span class="stat-label">Use Cases</span>
          </div>
          <div class="stat-block">
            <span class="stat-number">1</span>
            <span class="stat-label">Operator Hub</span>
          </div>
        </div>
      </div>

      <!-- Right Panel Visual Mockup -->
      <div class="hero-visual-panel">
        <div class="terminal-header">
          <span>SYSTEM_STATUS: SECURE</span>
          <span>TERMINAL_ID: 994-AA</span>
        </div>
        
        <div class="visual-locker">
          <div class="locker-card locker-card-1">
            <span class="status-badge badge-live">LIVE</span>
            <div style="font-weight: 900; font-size: 1.1rem; margin-top: 10px;">ECOM_CASH_FORECASTER.md</div>
            <div style="font-size:0.75rem; color: #9da0ac; margin-top:5px;">AI Studio App // Predictive liquidity engine</div>
          </div>
          
          <div class="locker-card locker-card-2">
            <span class="status-badge badge-proto">PROTOTYPE</span>
            <div style="font-weight: 900; font-size: 1.1rem; margin-top: 10px;">FUNDING_PATHFINDER_GPT</div>
            <div style="font-size:0.75rem; color: #9da0ac; margin-top:5px;">CustomGPT // Automated qualification engine</div>
          </div>
          
          <div class="locker-card locker-card-3">
            <span class="status-badge badge-cyan">STATIC APP</span>
            <div style="font-weight: 900; font-size: 1.1rem; margin-top: 10px;">MRR_TO_MONEY_SYSTEM</div>
            <div style="font-size:0.75rem; color: #9da0ac; margin-top:5px;">Prompt Script // Arbitrage optimizer</div>
          </div>
        </div>

        <div class="terminal-footer" style="font-size:0.7rem; color: var(--magenta);">
          <div>// ACTIVE MATRIX MONITORING... OK</div>
          <div style="margin-top:5px; font-family: monospace;">\$ jasonfeimster_ops_init --lock</div>
        </div>
      </div>

    </section>

    <!-- Featured Section -->
    <section class="section-container">
      <div class="section-heading-block">
        <h2 class="section-title">FEATURED WEAPONS</h2>
        <p class="section-subtitle">Not toys. Tools. Each one is built to qualify a lead, sharpen a workflow, educate a market, or turn business confusion into cash flow.</p>
      </div>
      
      <!-- Static Showcase of TOP Featured Tools -->
      <div class="featured-grid">
        <!-- Card 1 -->
        <div class="tool-card" style="border-left: 5px solid var(--acid-green);">
          <div class="card-top">
            <div class="card-header-row">
              <span class="platform-pill">AI Studio App</span>
              <span class="status-badge badge-live">LIVE</span>
            </div>
            <h3 class="tool-name">Ecommerce Cash Flow Forecaster</h3>
            <p class="tool-description">Instantly predict revenue dips, inventory choke points, and marketing capital requirements. Built with advanced Gemini-1.5-Pro parameters.</p>
          </div>
          <div class="card-meta">
            <span class="meta-tag">Cash Flow</span>
            <span class="meta-tag">Ecommerce Finance</span>
          </div>
          <div class="card-actions">
            <a href="#" class="btn-card-launch">Launch Tool</a>
            <a href="#" class="btn-card-code">&lt;/&gt;</a>
          </div>
        </div>

        <!-- Card 2 -->
        <div class="tool-card" style="border-left: 5px solid var(--orange);">
          <div class="card-top">
            <div class="card-header-row">
              <span class="platform-pill">CustomGPT</span>
              <span class="status-badge badge-live">LIVE</span>
            </div>
            <h3 class="tool-name">Get My Funding Offer</h3>
            <p class="tool-description">A lead magnet CustomGPT for loan brokers. Qualifies prospective business funding leads on-the-fly and generates pitch sheets.</p>
          </div>
          <div class="card-meta">
            <span class="meta-tag">Funding & Capital</span>
            <span class="meta-tag">Affiliate Growth</span>
          </div>
          <div class="card-actions">
            <a href="#" class="btn-card-launch">Launch Tool</a>
            <a href="#" class="btn-card-code">&lt;/&gt;</a>
          </div>
        </div>

        <!-- Card 3 -->
        <div class="tool-card" style="border-left: 5px solid var(--magenta);">
          <div class="card-top">
            <div class="card-header-row">
              <span class="platform-pill">Gemini Gem</span>
              <span class="status-badge badge-proto">PROTOTYPE</span>
            </div>
            <h3 class="tool-name">Funding Pathfinder GPT</h3>
            <p class="tool-description">Navigates convoluted alternative funding rules to locate eligible paths for complex borrower structures.</p>
          </div>
          <div class="card-meta">
            <span class="meta-tag">Business Credit</span>
            <span class="meta-tag">Founder Ops</span>
          </div>
          <div class="card-actions">
            <a href="#" class="btn-card-launch">Launch Tool</a>
            <a href="#" class="btn-card-code">&lt;/&gt;</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Searchable Directory Section -->
    <section id="directory" class="section-container">
      <div class="section-heading-block">
        <h2 class="section-title">SEARCH THE ARSENAL</h2>
        <p class="section-subtitle">Access the entire monorepo dynamic database. Filter by weapon-class, target use-case, or platform architecture.</p>
      </div>

      <!-- Live Filters Engine -->
      <div class="search-filter-controls">
        <div class="search-input-wrapper">
          <input type="text" id="dirSearch" class="search-field" placeholder="Search tools, platforms, use cases, or chaos-reduction devices...">
        </div>
        
        <div class="filter-chips-container" id="filterContainer">
          <button class="filter-chip active" data-filter="all">ALL WEAPONS</button>
          <button class="filter-chip" data-filter="CustomGPT">CustomGPTs</button>
          <button class="filter-chip" data-filter="Gemini Gem">Gemini Gems</button>
          <button class="filter-chip" data-filter="AI Studio App">AI Studio Apps</button>
          <button class="filter-chip" data-filter="Prompt System">Prompt Systems</button>
          <button class="filter-chip" data-filter="Funding & Capital">Funding & Capital</button>
          <button class="filter-chip" data-filter="Cash Flow">Cash Flow</button>
          <button class="filter-chip" data-filter="Business Credit">Business Credit</button>
          <button class="filter-chip" data-filter="Ecommerce Finance">Ecom Finance</button>
          <button class="filter-chip" data-filter="Affiliate Growth">Affiliate Growth</button>
          <button class="filter-chip" data-filter="Founder Ops">Founder Ops</button>
        </div>
      </div>

      <!-- Main Directory Grid (Rendered via JS) -->
      <div class="featured-grid" id="directoryGrid">
        <!-- Fallback Static Cards (will be replaced by JS or act as recovery) -->
        <div class="tool-card">
          <div class="card-top">
            <div class="card-header-row">
              <span class="platform-pill">Static App</span>
              <span class="status-badge badge-live">LIVE</span>
            </div>
            <h3 class="tool-name">Real-Time Cash Flow Analyzer</h3>
            <p class="tool-description">Run instant diagnostics on corporate banking exports. Returns a raw stress-test scorecard.</p>
          </div>
          <div class="card-meta">
            <span class="meta-tag">Cash Flow</span>
          </div>
          <div class="card-actions">
            <a href="#" class="btn-card-launch">Launch</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Platform Breakdown Section -->
    <section class="section-container">
      <div class="section-heading-block">
        <h2 class="section-title">BUILT ACROSS THE AI STACK</h2>
        <p class="section-subtitle">Different problems require different architectures. Here is how our engineering ecosystem distributes power.</p>
      </div>

      <div class="platform-stack-grid">
        <!-- Item 1 -->
        <div class="platform-item">
          <div class="platform-name"><span class="platform-accent"></span>CustomGPTs</div>
          <p class="platform-desc">Advanced ChatGPT configurations trained with heavy proprietary context files and dynamic OpenAPI schemas.</p>
        </div>
        <!-- Item 2 -->
        <div class="platform-item">
          <div class="platform-name" style="color: var(--magenta);"><span class="platform-accent" style="background: var(--magenta);"></span>Gemini Gems</div>
          <p class="platform-desc">Custom instructions on Google's ultra-large context models, built specifically for massive raw document ingestion.</p>
        </div>
        <!-- Item 3 -->
        <div class="platform-item">
          <div class="platform-name" style="color: var(--orange);"><span class="platform-accent" style="background: var(--orange);"></span>Google AI Studio Apps</div>
          <p class="platform-desc">Direct system integrations using API endpoints, designed for zero lag and structured JSON output tasks.</p>
        </div>
        <!-- Item 4 -->
        <div class="platform-item">
          <div class="platform-name" style="color: var(--yellow);"><span class="platform-accent" style="background: var(--yellow);"></span>Static Vercel Apps</div>
          <p class="platform-desc">Zero-database single-page tools built with raw HTML and lightweight JavaScript files for maximum speed.</p>
        </div>
        <!-- Item 5 -->
        <div class="platform-item">
          <div class="platform-name" style="color: var(--acid-green);"><span class="platform-accent" style="background: var(--acid-green);"></span>Prompt Vaults</div>
          <p class="platform-desc">Precision-coded copy/paste templates built for immediate output. Zero fluff, strict instruction sets.</p>
        </div>
        <!-- Item 6 -->
        <div class="platform-item">
          <div class="platform-name" style="color: var(--blue);"><span class="platform-accent" style="background: var(--blue);"></span>Automation Blueprints</div>
          <p class="platform-desc">Engineered workflow models built to trigger webhooks, format payloads, and pipe data into backend environments.</p>
        </div>
      </div>
    </section>

    <!-- Use Cases Section -->
    <section class="section-container">
      <div class="section-heading-block">
        <h2 class="section-title">BUILT FOR PEOPLE WHO SHIP</h2>
        <p class="section-subtitle">Tactical setups built to generate leverage in real-world business scenarios.</p>
      </div>

      <div class="usecase-matrix">
        <div class="usecase-box">
          <span class="usecase-num">01 // BROKERS</span>
          <div class="usecase-text">Find active funding options instantly for business owners.</div>
        </div>
        <div class="usecase-box">
          <span class="usecase-num">02 // LEAD GEN</span>
          <div class="usecase-text">Package intelligent CustomGPTs as high-conversion lead magnets.</div>
        </div>
        <div class="usecase-box">
          <span class="usecase-num">03 // CASH FLOW</span>
          <div class="usecase-text">Simulate complex e-commerce funding events before committing.</div>
        </div>
        <div class="usecase-box">
          <span class="usecase-num">04 // AUTOMATION</span>
          <div class="usecase-text">Turn rough AI Studio models into deployed production apps.</div>
        </div>
        <div class="usecase-box">
          <span class="usecase-num">05 // BUILDERS</span>
          <div class="usecase-text">Showcase modular systems with a proof-of-work dashboard.</div>
        </div>
        <div class="usecase-box">
          <span class="usecase-num">06 // WORKFLOWS</span>
          <div class="usecase-text">Inject prompts directly into Zapier or Make.com operations.</div>
        </div>
      </div>
    </section>

    <!-- Rules Section -->
    <section class="principles-section">
      <h2 class="section-title" style="color: var(--yellow);">RULES OF THE ARSENAL</h2>
      <p style="color: #9da0ac;">Every piece of software hosted here adheres to standard operations constraints.</p>
      
      <div class="principles-grid">
        <!-- P1 -->
        <div class="principle-card">
          <div class="principle-title">01 / REAL LEVERAGE ONLY</div>
          <p class="principle-body">Every tool must solve a direct operational headache. If it doesn't solve something today, we don't build it.</p>
          <span class="principle-num">01</span>
        </div>
        <!-- P2 -->
        <div class="principle-card">
          <div class="principle-title">02 / EVERY AGENT NEEDS A PATH</div>
          <p class="principle-body">An agent must point to a direct call to action. No conversational loops that terminate in zero value.</p>
          <span class="principle-num">02</span>
        </div>
        <!-- P3 -->
        <div class="principle-card">
          <div class="principle-title">03 / PROMPTS ARE IP</div>
          <p class="principle-body">Treat system instructions as production assets, not disposable chat box conversations. Version everything.</p>
          <span class="principle-num">03</span>
        </div>
        <!-- P4 -->
        <div class="principle-card">
          <div class="principle-title">04 / SHIP NOW, TWEAK LATER</div>
          <p class="principle-body">Prototype rapidly, test on actual corporate documents, and ship before your target audience gets board-room fatigue.</p>
          <span class="principle-num">04</span>
        </div>
        <!-- P5 -->
        <div class="principle-card">
          <div class="principle-title">05 / ZERO FLUFF WARRANTY</div>
          <p class="principle-body">If it doesn't capture a prospect, qualify credit, educate the buyer, or compress workload: it goes to the dumpster.</p>
          <span class="principle-num">05</span>
        </div>
      </div>
    </section>

    <!-- Final CTA Area -->
    <section class="final-cta-block">
      <div class="cyber-crosshair ch-top-left"></div>
      <div class="cyber-crosshair ch-bottom-right"></div>
      
      <h2 class="cta-title">DON'T COLLECT AI TOYS.<br><span class="accent-stroke accent-yellow">BUILD AN ARSENAL.</span></h2>
      <p class="cta-desc">Every script, calculator, tool, and workspace setup should either qualify leads, unlock funding paths, or secure real working hours back.</p>
      
      <div class="cta-btn-group">
        <a href="#directory" class="btn-brutal btn-cyan">Browse Entire Database</a>
        <a href="https://github.com" target="_blank" class="btn-brutal btn-outline">Submit Custom Agent</a>
      </div>
    </section>

    <!-- Footer -->
    <footer>
      <div class="footer-left">
        &copy; 2024 Jason Feimster // <span>AI Agent Arsenal</span>. Built for operators. Released under MIT license.
      </div>
      <div class="footer-right">
        <a href="https://github.com" class="footer-link">GitHub Repo</a>
        <a href="#" class="footer-link">Documentation</a>
        <a href="#" class="footer-link">Vercel Host</a>
      </div>
    </footer>

  </div>

  <!-- JavaScript Engine for Live Filters & Dynamic Rendering -->
  <script>
    // Sample Tool Database Array
    const toolsDatabase = [
      {
        id: "ecom-cash-flow",
        name: "Ecommerce Cash Flow Forecaster",
        platform: "AI Studio App",
        categories: ["Cash Flow", "Ecommerce Finance"],
        description: "Instantly predict revenue dips, inventory choke points, and marketing capital requirements using Gemini-1.5-Pro models.",
        status: "Live",
        statusClass: "badge-live",
        accent: "var(--acid-green)",
        launchUrl: "#",
        repoUrl: "https://github.com"
      },
      {
        id: "get-my-funding",
        name: "Get My Funding Offer",
        platform: "CustomGPT",
        categories: ["Funding & Capital", "Affiliate Growth"],
        description: "A highly effective lead magnet CustomGPT for capital brokers. Dynamic lead qualification sequence that outputs full pitch files.",
        status: "Live",
        statusClass: "badge-live",
        accent: "var(--orange)",
        launchUrl: "#",
        repoUrl: "https://github.com"
      },
      {
        id: "funding-pathfinder",
        name: "Funding Pathfinder GPT",
        platform: "Gemini Gem",
        categories: ["Business Credit", "Founder Ops", "Funding & Capital"],
        description: "Parses complex rule engines to find active non-dilutive lending avenues for complex corporate structures.",
        status: "Prototype",
        statusClass: "badge-proto",
        accent: "var(--magenta)",
        launchUrl: "#",
        repoUrl: "https://github.com"
      },
      {
        id: "realtime-analyzer",
        name: "Real-Time Cash Flow Analyzer",
        platform: "Static App",
        categories: ["Cash Flow", "Founder Ops"],
        description: "Zero-database analytics page for processing corporate banking ledger sheets and extracting true runway diagnostics.",
        status: "Live",
        statusClass: "badge-live",
        accent: "var(--cyan)",
        launchUrl: "#",
        repoUrl: "https://github.com"
      },
      {
        id: "goal-tracker",
        name: "Funding Goal Tracker",
        platform: "Prompt System",
        categories: ["Funding & Capital", "Founder Ops"],
        description: "Precision-engineered prompt sequence designed to reverse-engineer business goals into capital milestones.",
        status: "Live",
        statusClass: "badge-live",
        accent: "var(--yellow)",
        launchUrl: "#",
        repoUrl: "https://github.com"
      },
      {
        id: "mrr-to-money",
        name: "MRR to Money GPT",
        platform: "CustomGPT",
        categories: ["Cash Flow", "Founder Ops"],
        description: "Specialized dynamic model that helps SaaS founders trade monthly recurring revenue into immediate non-dilutive liquidity packages.",
        status: "Prototype",
        statusClass: "badge-proto",
        accent: "var(--magenta)",
        launchUrl: "#",
        repoUrl: "https://github.com"
      },
      {
        id: "vc-backup",
        name: "VC Backup Plan GPT",
        platform: "CustomGPT",
        categories: ["Funding & Capital", "Founder Ops"],
        description: "Alternative venture funding and emergency working capital roadmap generator when standard paths fail.",
        status: "Draft",
        statusClass: "badge-yellow",
        accent: "var(--yellow)",
        launchUrl: "#",
        repoUrl: "https://github.com"
      },
      {
        id: "bizcredit-builder",
        name: "BizCredit Builder GPT",
        platform: "Gemini Gem",
        categories: ["Business Credit", "Affiliate Growth"],
        description: "Engineered instruction set built to systematically optimize merchant profiles for major corporate lines of credit.",
        status: "Live",
        statusClass: "badge-live",
        accent: "var(--acid-green)",
        launchUrl: "#",
        repoUrl: "https://github.com"
      },
      {
        id: "gpt-stack-builder",
        name: "GPT Stack Builder",
        platform: "Prompt System",
        categories: ["Founder Ops", "Affiliate Growth"],
        description: "Converts disorganized operator tasks into a structured system of connected GPT prompts, API triggers, and automation steps.",
        status: "Live",
        statusClass: "badge-live",
        accent: "var(--cyan)",
        launchUrl: "#",
        repoUrl: "https://github.com"
      },
      {
        id: "flash-ui-portfolio",
        name: "Flash UI Portfolio",
        platform: "Vercel App",
        categories: ["Founder Ops", "Affiliate Growth"],
        description: "Instantly bundles your live custom agents into a high-octane brutalist landing page setup like this one.",
        status: "Needs Update",
        statusClass: "badge-danger",
        accent: "var(--red)",
        launchUrl: "#",
        repoUrl: "https://github.com"
      }
    ];

    // DOM Elements
    const directoryGrid = document.getElementById('directoryGrid');
    const searchInput = document.getElementById('dirSearch');
    const filterContainer = document.getElementById('filterContainer');

    let activeFilter = 'all';
    let searchQuery = '';

    // Render Function
    function renderDirectory() {
      // Filter list
      const filteredTools = toolsDatabase.filter(tool => {
        // Match Search Query
        const matchesSearch = 
          tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          tool.platform.toLowerCase().includes(searchQuery.toLowerCase()) ||
          tool.categories.some(cat => cat.toLowerCase().includes(searchQuery.toLowerCase()));

        // Match Filter Category/Platform
        let matchesFilter = false;
        if (activeFilter === 'all') {
          matchesFilter = true;
        } else {
          // Check if platform matches or if any categories match
          matchesFilter = (tool.platform === activeFilter) || (tool.categories.includes(activeFilter));
        }

        return matchesSearch && matchesFilter;
      });

      // Clear Grid
      directoryGrid.innerHTML = '';

      // Check for empty state
      if (filteredTools.length === 0) {
        directoryGrid.innerHTML = \`
          <div class="empty-state">
            <h3 class="empty-title">NO WEAPONS DEPLOYED</h3>
            <p>Your query didn't match any of the current arsenal modules. Try running a broader search command.</p>
          </div>
        \`;
        return;
      }

      // Render cards
      filteredTools.forEach(tool => {
        const cardHtml = \`
          <div class="tool-card" style="border-left: 5px solid \${tool.accent || 'var(--graphite)'}">
            <div class="card-top">
              <div class="card-header-row">
                <span class="platform-pill">\${tool.platform}</span>
                <span class="status-badge \${tool.statusClass}">\${tool.status}</span>
              </div>
              <h3 class="tool-name">\${tool.name}</h3>
              <p class="tool-description">\${tool.description}</p>
            </div>
            <div class="card-meta">
              \${tool.categories.map(cat => \`<span class="meta-tag">\${cat}</span>\`).join('')}
            </div>
            <div class="card-actions">
              <a href="\${tool.launchUrl}" class="btn-card-launch">Launch Tool</a>
              <a href="\${tool.repoUrl}" class="btn-card-code" target="_blank">&lt;/&gt;</a>
            </div>
          </div>
        \`;
        directoryGrid.insertAdjacentHTML('beforeend', cardHtml);
      });
    }

    // Filter Chips Event Listener
    filterContainer.addEventListener('click', (e) => {
      if (e.target.classList.contains('filter-chip')) {
        // Toggle Active Class
        document.querySelectorAll('.filter-chip').forEach(chip => chip.classList.remove('active'));
        e.target.classList.add('active');

        // Set Active Filter value
        activeFilter = e.target.getAttribute('data-filter');
        renderDirectory();
      }
    });

    // Search Box Event Listener
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderDirectory();
    });

    // Initialize Directory Rendering on Page Load
    document.addEventListener('DOMContentLoaded', () => {
      renderDirectory();
    });
  </script>
      ` }} />
    </main>
  );
}