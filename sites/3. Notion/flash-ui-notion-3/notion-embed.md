### Generated UI Component

To use this in Notion:
1. Create a "/code" block
2. Set language to "HTML"
3. Paste the following:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>AI Agent Arsenal // Tactical Operator Tools</title>
  <style>
    /* Neo-Brutalist & Cyberpunk Reset & Theme Setup */
    :root {
      --deep-black: #050505;
      --carbon-black: #0A0B0F;
      --graphite: #171821;
      --off-white: #F4F1E8;
      --cyan: #00E5FF;
      --acid-green: #B6FF00;
      --magenta: #FF2BD6;
      --orange: #FF7A00;
      --yellow: #FFE600;
      --red: #FF1744;
      --blue: #245BFF;
      --border-width: 3px;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: 'Courier New', Courier, monospace;
    }

    body {
      background-color: var(--deep-black);
      color: var(--off-white);
      overflow-x: hidden;
      line-height: 1.4;
      /* CSS grid background overlay for cyberpunk terminal feel */
      background-image: 
        linear-gradient(rgba(23, 24, 33, 0.65) 1px, transparent 1px),
        linear-gradient(90deg, rgba(23, 24, 33, 0.65) 1px, transparent 1px);
      background-size: 30px 30px;
      background-attachment: fixed;
    }

    /* Headings & Typography */
    h1, h2, h3, h4, h5, h6 {
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: -0.03em;
    }

    /* Global Micro-components */
    .terminal-text {
      font-family: 'Courier New', Courier, monospace;
      color: var(--acid-green);
    }

    /* Custom Scrollbar */
    ::-webkit-scrollbar {
      width: 12px;
    }
    ::-webkit-scrollbar-track {
      background: var(--carbon-black);
      border-left: var(--border-width) solid var(--graphite);
    }
    ::-webkit-scrollbar-thumb {
      background: var(--graphite);
      border: 2px solid var(--carbon-black);
    }
    ::-webkit-scrollbar-thumb:hover {
      background: var(--cyan);
    }

    /* Outer Wrapper for Brutalist borders */
    .site-wrapper {
      max-width: 1400px;
      margin: 0 auto;
      border-left: var(--border-width) solid var(--graphite);
      border-right: var(--border-width) solid var(--graphite);
      background-color: rgba(10, 11, 15, 0.95);
      position: relative;
    }

    /* Header Nav */
    header {
      position: sticky;
      top: 0;
      z-index: 100;
      background-color: var(--deep-black);
      border-bottom: var(--border-width) solid var(--graphite);
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 15px 30px;
    }

    .logo-container {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .brand-accent-box {
      width: 16px;
      height: 16px;
      background-color: var(--magenta);
      animation: pulse-glow 1.5s infinite alternate;
    }

    @keyframes pulse-glow {
      0% { transform: scale(1); filter: drop-shadow(0 0 2px var(--magenta)); }
      100% { transform: scale(1.15); filter: drop-shadow(0 0 10px var(--magenta)); }
    }

    .logo-text {
      font-size: 1.2rem;
      font-weight: 900;
      letter-spacing: 1px;
      color: var(--off-white);
    }

    .logo-text span {
      color: var(--cyan);
    }

    .nav-stats {
      display: flex;
      gap: 20px;
      font-size: 0.8rem;
    }

    .nav-stat-item {
      display: flex;
      align-items: center;
      gap: 8px;
      background: var(--graphite);
      padding: 4px 10px;
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .status-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: var(--acid-green);
      box-shadow: 0 0 8px var(--acid-green);
    }

    /* Hero Section */
    .hero-container {
      display: grid;
      grid-template-columns: 1.2fr 0.8fr;
      border-bottom: var(--border-width) solid var(--graphite);
      min-height: 80vh;
    }

    @media (max-width: 968px) {
      .hero-container {
        grid-template-columns: 1fr;
      }
      .hero-visual-panel {
        display: none !important;
      }
    }

    .hero-text-panel {
      padding: 60px 40px;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .hero-eyebrow {
      font-size: 0.9rem;
      color: var(--cyan);
      letter-spacing: 0.2em;
      margin-bottom: 15px;
      font-weight: bold;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .hero-eyebrow::before {
      content: "";
      display: inline-block;
      width: 24px;
      height: 3px;
      background-color: var(--cyan);
    }

    .hero-headline {
      font-size: clamp(3rem, 6vw, 5.5rem);
      line-height: 0.85;
      margin-bottom: 25px;
      font-weight: 950;
    }

    .accent-stroke {
      color: transparent;
      -webkit-text-stroke: 2px var(--off-white);
    }

    .accent-cyan {
      color: var(--cyan);
    }

    .accent-magenta {
      color: var(--magenta);
    }

    .accent-yellow {
      color: var(--yellow);
    }

    .hero-subheadline {
      font-size: 1.25rem;
      font-weight: bold;
      color: var(--off-white);
      margin-bottom: 20px;
      border-left: 4px solid var(--magenta);
      padding-left: 15px;
      line-height: 1.5;
    }

    .hero-microcopy {
      color: #9da0ac;
      font-size: 0.95rem;
      margin-bottom: 35px;
      max-width: 650px;
      line-height: 1.6;
    }

    .hero-ctas {
      display: flex;
      flex-wrap: wrap;
      gap: 15px;
      margin-bottom: 50px;
    }

    /* Brutalist Buttons */
    .btn-brutal {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 16px 32px;
      font-weight: bold;
      text-transform: uppercase;
      text-decoration: none;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
      font-size: 1.1rem;
      border: var(--border-width) solid var(--graphite);
      cursor: pointer;
      position: relative;
      transition: all 0.15s ease;
    }

    .btn-orange {
      background-color: var(--orange);
      color: var(--deep-black);
      box-shadow: 4px 4px 0px 0px var(--off-white);
    }

    .btn-orange:hover {
      transform: translate(-2px, -2px);
      box-shadow: 6px 6px 0px 0px var(--cyan);
    }

    .btn-cyan {
      background-color: var(--cyan);
      color: var(--deep-black);
      box-shadow: 4px 4px 0px 0px var(--off-white);
    }

    .btn-cyan:hover {
      transform: translate(-2px, -2px);
      box-shadow: 6px 6px 0px 0px var(--magenta);
    }

    .btn-outline {
      background-color: transparent;
      color: var(--off-white);
      border-color: var(--off-white);
      box-shadow: 4px 4px 0px 0px var(--graphite);
    }

    .btn-outline:hover {
      background-color: var(--graphite);
      transform: translate(-2px, -2px);
      box-shadow: 6px 6px 0px 0px var(--acid-green);
    }

    /* Stats Banner */
    .hero-stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
      gap: 15px;
      border-top: 1px solid var(--graphite);
      padding-top: 30px;
    }

    .stat-block {
      background-color: rgba(23, 24, 33, 0.4);
      border: 1px solid var(--graphite);
      padding: 15px;
      position: relative;
    }

    .stat-number {
      font-size: 2rem;
      font-weight: 900;
      color: var(--yellow);
      display: block;
    }

    .stat-label {
      font-size: 0.75rem;
      color: #9da0ac;
      text-transform: uppercase;
    }

    .stat-block::after {
      content: "[+]";
      position: absolute;
      top: 5px;
      right: 5px;
      font-size: 0.65rem;
      color: var(--graphite);
    }

    /* Right Visual Panel */
    .hero-visual-panel {
      background-color: rgba(10, 11, 15, 0.95);
      border-left: var(--border-width) solid var(--graphite);
      padding: 30px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;
    }

    .terminal-header {
      border-bottom: 2px solid var(--graphite);
      padding-bottom: 10px;
      display: flex;
      justify-content: space-between;
      font-size: 0.75rem;
      color: var(--cyan);
    }

    .visual-locker {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 20px;
      margin: 30px 0;
    }

    .locker-card {
      border: 2px solid var(--graphite);
      background: var(--deep-black);
      padding: 15px;
      position: relative;
    }

    .locker-card-1 {
      border-left: 6px solid var(--acid-green);
      transform: rotate(-1deg);
    }

    .locker-card-2 {
      border-left: 6px solid var(--magenta);
      transform: rotate(1deg);
      margin-left: 10px;
    }

    .locker-card-3 {
      border-left: 6px solid var(--cyan);
      transform: rotate(-0.5deg);
    }

    .status-badge {
      display: inline-block;
      font-size: 0.65rem;
      padding: 2px 6px;
      text-transform: uppercase;
      font-weight: bold;
      border-radius: 2px;
    }

    .badge-live { background-color: var(--acid-green); color: var(--deep-black); }
    .badge-proto { background-color: var(--magenta); color: var(--off-white); }
    .badge-cyan { background-color: var(--cyan); color: var(--deep-black); }
    .badge-orange { background-color: var(--orange); color: var(--deep-black); }
    .badge-yellow { background-color: var(--yellow); color: var(--deep-black); }
    .badge-danger { background-color: var(--red); color: var(--off-white); }

    /* Section Headers */
    .section-container {
      border-bottom: var(--border-width) solid var(--graphite);
      position: relative;
    }

    .section-heading-block {
      padding: 50px 40px;
      border-bottom: var(--border-width) solid var(--graphite);
      background-color: var(--carbon-black);
    }

    .section-title {
      font-size: clamp(2rem, 4vw, 3.5rem);
      line-height: 1;
      margin-bottom: 10px;
    }

    .section-subtitle {
      font-size: 1.1rem;
      color: #9da0ac;
      max-width: 800px;
    }

    /* Grid layout for featured tools */
    .featured-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
      gap: 0px; /* Flush brutalist borders */
    }

    @media (max-width: 480px) {
      .featured-grid {
        grid-template-columns: 1fr;
      }
    }

    /* Tool Card */
    .tool-card {
      background-color: var(--carbon-black);
      border-right: var(--border-width) solid var(--graphite);
      border-bottom: var(--border-width) solid var(--graphite);
      padding: 30px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      min-height: 380px;
      transition: all 0.2s cubic-bezier(0.165, 0.84, 0.44, 1);
      position: relative;
    }

    /* Last item columns fixes based on dynamic grid */
    .tool-card:hover {
      background-color: var(--deep-black);
      box-shadow: inset 0 0 20px rgba(0, 229, 255, 0.1);
      z-index: 2;
    }

    .card-top {
      margin-bottom: 25px;
    }

    .card-header-row {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 15px;
      gap: 10px;
    }

    .platform-pill {
      font-size: 0.7rem;
      font-weight: bold;
      background: var(--graphite);
      padding: 3px 8px;
      border: 1px solid rgba(255, 255, 255, 0.15);
      color: var(--off-white);
      text-transform: uppercase;
    }

    .tool-name {
      font-size: 1.6rem;
      line-height: 1.1;
      margin-bottom: 10px;
      transition: color 0.15s ease;
    }

    .tool-card:hover .tool-name {
      color: var(--cyan);
    }

    .tool-description {
      color: #9da0ac;
      font-size: 0.85rem;
      line-height: 1.5;
    }

    .card-meta {
      border-top: 1px dashed var(--graphite);
      padding-top: 15px;
      margin-top: 20px;
    }

    .meta-tag {
      font-size: 0.65rem;
      background: rgba(255,255,255,0.05);
      padding: 2px 6px;
      color: var(--off-white);
      margin-right: 5px;
      display: inline-block;
      margin-bottom: 5px;
    }

    .card-actions {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 10px;
      margin-top: 20px;
    }

    .btn-card-launch {
      background-color: var(--off-white);
      color: var(--deep-black);
      border: 2px solid var(--graphite);
      font-weight: 900;
      text-align: center;
      padding: 10px;
      font-size: 0.8rem;
      text-transform: uppercase;
      text-decoration: none;
      display: inline-block;
      transition: all 0.15s ease;
    }

    .btn-card-launch:hover {
      background-color: var(--cyan);
      box-shadow: 2px 2px 0px 0px var(--off-white);
    }

    .btn-card-code {
      border: 2px solid var(--graphite);
      background-color: transparent;
      color: var(--off-white);
      padding: 10px 15px;
      display: flex;
      align-items: center;
      justify-content: center;
      text-decoration: none;
      transition: all 0.15s ease;
    }

    .btn-card-code:hover {
      border-color: var(--magenta);
      color: var(--magenta);
    }

    /* Filter System Section */
    .search-filter-controls {
      background-color: var(--deep-black);
      padding: 30px 40px;
      border-bottom: var(--border-width) solid var(--graphite);
    }

    /* Search input terminal-styled */
    .search-input-wrapper {
      position: relative;
      margin-bottom: 25px;
    }

    .search-input-wrapper::before {
      content: "$ SEARCH_WEAPONS:>";
      position: absolute;
      left: 15px;
      top: 50%;
      transform: translateY(-50%);
      font-family: 'Courier New', Courier, monospace;
      color: var(--acid-green);
      font-weight: bold;
      font-size: 0.9rem;
      pointer-events: none;
    }

    .search-field {
      width: 100%;
      background-color: var(--carbon-black);
      border: 3px solid var(--graphite);
      padding: 18px 20px 18px 230px;
      color: var(--off-white);
      font-size: 1.1rem;
      outline: none;
      font-family: 'Courier New', Courier, monospace;
      transition: all 0.15s ease;
    }

    @media (max-width: 768px) {
      .search-input-wrapper::before {
        display: none;
      }
      .search-field {
        padding-left: 15px;
      }
    }

    .search-field:focus {
      border-color: var(--cyan);
      box-shadow: 0 0 10px rgba(0, 229, 255, 0.2);
    }

    /* Filter Chips Grid */
    .filter-chips-container {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }

    .filter-chip {
      background-color: var(--graphite);
      border: 2px solid transparent;
      color: #9da0ac;
      padding: 10px 18px;
      cursor: pointer;
      font-weight: bold;
      text-transform: uppercase;
      font-size: 0.8rem;
      transition: all 0.15s ease;
    }

    .filter-chip:hover {
      color: var(--off-white);
      border-color: var(--graphite);
      background-color: rgba(255,255,255,0.05);
    }

    .filter-chip.active {
      background-color: var(--acid-green);
      color: var(--deep-black);
      border-color: var(--acid-green);
      box-shadow: 3px 3px 0px 0px var(--off-white);
    }

    /* Platform Grid Area */
    .platform-stack-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 20px;
      padding: 40px;
    }

    .platform-item {
      background: var(--carbon-black);
      border: 2px solid var(--graphite);
      padding: 25px;
      position: relative;
    }

    .platform-item::before {
      content: "";
      position: absolute;
      top: -2px;
      left: -2px;
      width: 40px;
      height: 4px;
      background: var(--cyan);
    }

    .platform-name {
      font-size: 1.3rem;
      margin-bottom: 12px;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .platform-accent {
      width: 8px;
      height: 8px;
      background: var(--cyan);
    }

    .platform-desc {
      font-size: 0.85rem;
      color: #9da0ac;
      line-height: 1.5;
    }

    /* Use Case Section Matrix */
    .usecase-matrix {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1px;
      background-color: var(--graphite);
    }

    .usecase-box {
      background-color: var(--deep-black);
      padding: 30px;
      transition: all 0.15s ease;
    }

    .usecase-box:hover {
      background-color: var(--carbon-black);
    }

    .usecase-num {
      font-size: 0.75rem;
      color: var(--magenta);
      margin-bottom: 15px;
      display: block;
      font-weight: bold;
    }

    .usecase-text {
      font-size: 1.15rem;
      font-weight: bold;
      color: var(--off-white);
      line-height: 1.4;
    }

    /* Rules of Arsenal */
    .principles-section {
      padding: 60px 40px;
      background: var(--carbon-black);
    }

    .principles-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 20px;
      margin-top: 40px;
    }

    .principle-card {
      border: 2px solid var(--graphite);
      padding: 25px;
      background-color: var(--deep-black);
      position: relative;
      overflow: hidden;
    }

    .principle-card::after {
      content: "";
      position: absolute;
      top: 0;
      right: 0;
      width: 0;
      height: 0;
      border-style: solid;
      border-width: 0 16px 16px 0;
      border-color: transparent var(--yellow) transparent transparent;
    }

    .principle-num {
      font-size: 2rem;
      font-weight: 900;
      color: rgba(255,255,255,0.05);
      position: absolute;
      bottom: 5px;
      right: 10px;
      line-height: 1;
    }

    .principle-title {
      font-size: 1rem;
      color: var(--yellow);
      margin-bottom: 10px;
      font-weight: bold;
      text-transform: uppercase;
    }

    .principle-body {
      font-size: 0.85rem;
      color: #9da0ac;
      line-height: 1.6;
      position: relative;
      z-index: 1;
    }

    /* CTA Bottom Box */
    .final-cta-block {
      background-color: var(--deep-black);
      padding: 80px 40px;
      border-bottom: var(--border-width) solid var(--graphite);
      text-align: center;
      position: relative;
      overflow: hidden;
    }

    .cyber-crosshair {
      position: absolute;
      width: 40px;
      height: 40px;
      border: 1px dashed rgba(255, 255, 255, 0.15);
    }

    .ch-top-left { top: 20px; left: 20px; border-right: none; border-bottom: none; }
    .ch-bottom-right { bottom: 20px; right: 20px; border-left: none; border-top: none; }

    .cta-title {
      font-size: clamp(2.5rem, 5vw, 4rem);
      margin-bottom: 15px;
      line-height: 1;
    }

    .cta-desc {
      color: #9da0ac;
      max-width: 700px;
      margin: 0 auto 35px auto;
      font-size: 1.1rem;
    }

    .cta-btn-group {
      display: flex;
      justify-content: center;
      gap: 20px;
      flex-wrap: wrap;
    }

    /* Footer */
    footer {
      background-color: var(--deep-black);
      padding: 40px;
      border-top: var(--border-width) solid var(--graphite);
      display: grid;
      grid-template-columns: 1fr auto;
      align-items: center;
      gap: 20px;
    }

    @media (max-width: 768px) {
      footer {
        grid-template-columns: 1fr;
        text-align: center;
      }
    }

    .footer-left {
      color: #9da0ac;
      font-size: 0.8rem;
    }

    .footer-left span {
      color: var(--cyan);
    }

    .footer-right {
      display: flex;
      gap: 15px;
    }

    .footer-link {
      color: var(--off-white);
      text-decoration: none;
      font-size: 0.8rem;
      border-bottom: 1px solid var(--graphite);
    }

    .footer-link:hover {
      color: var(--acid-green);
      border-color: var(--acid-green);
    }

    /* Empty state warning */
    .empty-state {
      grid-column: 1 / -1;
      padding: 50px;
      text-align: center;
      border: 2px dashed var(--red);
      background-color: rgba(255, 23, 68, 0.05);
      color: var(--off-white);
    }

    .empty-title {
      font-size: 1.5rem;
      color: var(--red);
      margin-bottom: 10px;
    }

    /* Matrix Glow accents */
    .glow-cyan { filter: drop-shadow(0 0 5px var(--cyan)); }
    .glow-magenta { filter: drop-shadow(0 0 5px var(--magenta)); }
  </style>
</head>
<body>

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
          <div style="margin-top:5px; font-family: monospace;">$ jasonfeimster_ops_init --lock</div>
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
        directoryGrid.innerHTML = `
          <div class="empty-state">
            <h3 class="empty-title">NO WEAPONS DEPLOYED</h3>
            <p>Your query didn't match any of the current arsenal modules. Try running a broader search command.</p>
          </div>
        `;
        return;
      }

      // Render cards
      filteredTools.forEach(tool => {
        const cardHtml = `
          <div class="tool-card" style="border-left: 5px solid ${tool.accent || 'var(--graphite)'}">
            <div class="card-top">
              <div class="card-header-row">
                <span class="platform-pill">${tool.platform}</span>
                <span class="status-badge ${tool.statusClass}">${tool.status}</span>
              </div>
              <h3 class="tool-name">${tool.name}</h3>
              <p class="tool-description">${tool.description}</p>
            </div>
            <div class="card-meta">
              ${tool.categories.map(cat => `<span class="meta-tag">${cat}</span>`).join('')}
            </div>
            <div class="card-actions">
              <a href="${tool.launchUrl}" class="btn-card-launch">Launch Tool</a>
              <a href="${tool.repoUrl}" class="btn-card-code" target="_blank">&lt;/&gt;</a>
            </div>
          </div>
        `;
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
</body>
</html>
```