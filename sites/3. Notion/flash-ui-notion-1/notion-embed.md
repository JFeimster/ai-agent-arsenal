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
  <title>AI Agent Arsenal // Jason Feimster</title>
  
  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Space+Grotesk:wght@400;700;800&display=swap" rel="stylesheet">

  <style>
    /* Neo-Brutalist & Cyberpunk Global Variables */
    :root {
      --deep-black: #050505;
      --carbon-black: #0A0B0F;
      --graphite: #171821;
      --off-white: #F4F1E8;
      
      /* Primary Accents */
      --cyan: #00E5FF;
      --acid-green: #B6FF00;
      --magenta: #FF2BD6;
      --orange: #FF7A00;
      --yellow: #FFE600;
      --red: #FF1744;
      --blue: #245BFF;

      /* Shadows */
      --neo-shadow-cyan: 5px 5px 0px var(--cyan);
      --neo-shadow-green: 5px 5px 0px var(--acid-green);
      --neo-shadow-magenta: 5px 5px 0px var(--magenta);
      --neo-shadow-orange: 5px 5px 0px var(--orange);
      --neo-shadow-yellow: 7px 7px 0px var(--yellow);
      --neo-shadow-white: 5px 5px 0px var(--off-white);
      --neo-shadow-black: 6px 6px 0px rgba(0,0,0,1);
    }

    /* Reset & Base */
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    ::selection {
      background-color: var(--acid-green);
      color: var(--deep-black);
    }

    ::-webkit-scrollbar {
      width: 12px;
    }
    ::-webkit-scrollbar-track {
      background: var(--carbon-black);
      border-left: 3px solid var(--graphite);
    }
    ::-webkit-scrollbar-thumb {
      background: var(--graphite);
      border: 3px solid var(--carbon-black);
    }
    ::-webkit-scrollbar-thumb:hover {
      background: var(--cyan);
    }

    body {
      background-color: var(--deep-black);
      color: var(--off-white);
      font-family: 'Space Grotesk', -apple-system, sans-serif;
      overflow-x: hidden;
      background-image: 
        linear-gradient(rgba(23, 24, 33, 0.4) 1px, transparent 1px),
        linear-gradient(90deg, rgba(23, 24, 33, 0.4) 1px, transparent 1px);
      background-size: 30px 30px;
      background-position: center;
    }

    /* Utilities */
    .mono {
      font-family: 'Share Tech Mono', monospace;
      text-transform: uppercase;
    }

    .glow-cyan { text-shadow: 0 0 10px rgba(0, 229, 255, 0.5); }
    .glow-green { text-shadow: 0 0 10px rgba(182, 255, 0, 0.5); }
    .glow-magenta { text-shadow: 0 0 10px rgba(255, 43, 214, 0.5); }
    .glow-yellow { text-shadow: 0 0 10px rgba(255, 230, 0, 0.5); }

    /* Top Sticky Navigation Bar */
    .terminal-nav {
      position: sticky;
      top: 0;
      z-index: 1000;
      background: var(--carbon-black);
      border-bottom: 4px solid var(--off-white);
      padding: 1rem 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .brand-group {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .brand-logo {
      background: var(--acid-green);
      color: var(--deep-black);
      font-weight: 800;
      padding: 0.5rem 1rem;
      border: 2px solid var(--deep-black);
      box-shadow: 3px 3px 0px var(--off-white);
      font-size: 1.2rem;
      text-transform: uppercase;
      letter-spacing: -1px;
    }

    .brand-meta {
      font-size: 0.8rem;
      color: #888;
    }

    .nav-links {
      display: flex;
      gap: 1.5rem;
      align-items: center;
    }

    .nav-link {
      color: var(--off-white);
      text-decoration: none;
      font-weight: 700;
      padding: 0.5rem 0.8rem;
      border: 2px solid transparent;
      transition: all 0.15s ease;
    }

    .nav-link:hover {
      border: 2px solid var(--cyan);
      background: var(--graphite);
      color: var(--cyan);
    }

    .nav-cta {
      background: var(--orange);
      color: var(--deep-black);
      font-weight: 800;
      padding: 0.6rem 1.2rem;
      border: 2px solid var(--off-white);
      box-shadow: 4px 4px 0px var(--cyan);
      text-decoration: none;
      transition: all 0.1s ease;
    }

    .nav-cta:hover {
      transform: translate(2px, 2px);
      box-shadow: 2px 2px 0px var(--cyan);
    }

    /* Main Container Grid */
    .container {
      max-width: 1440px;
      margin: 0 auto;
      padding: 2rem;
    }

    /* Dynamic Grid Layout */
    .grid-dashboard-top {
      display: grid;
      grid-template-columns: 1fr 1.2fr;
      gap: 2rem;
      margin-top: 2rem;
      margin-bottom: 2.5rem;
    }

    @media (max-width: 1100px) {
      .grid-dashboard-top {
        grid-template-columns: 1fr;
      }
    }

    /* Hero Section Component */
    .hero-content {
      background: var(--carbon-black);
      border: 4px solid var(--off-white);
      padding: 2.5rem;
      box-shadow: var(--neo-shadow-magenta);
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .corner-tag {
      position: absolute;
      top: 0;
      right: 0;
      background: var(--magenta);
      color: var(--deep-black);
      font-weight: bold;
      padding: 0.25rem 1rem;
      font-size: 0.75rem;
      border-bottom: 3px solid var(--off-white);
      border-left: 3px solid var(--off-white);
    }

    .hero-eyebrow {
      color: var(--cyan);
      font-size: 1rem;
      letter-spacing: 3px;
      margin-bottom: 1rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .hero-eyebrow::before {
      content: '';
      display: inline-block;
      width: 12px;
      height: 12px;
      background: var(--acid-green);
      animation: blink 1s infinite steps(2);
    }

    @keyframes blink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0; }
    }

    .hero-title {
      font-size: 4rem;
      font-weight: 800;
      line-height: 0.95;
      letter-spacing: -2px;
      margin-bottom: 1.5rem;
      text-transform: uppercase;
    }

    .hero-title span.accent-1 {
      color: var(--off-white);
      background-color: var(--blue);
      padding: 0 0.5rem;
    }

    .hero-title span.accent-2 {
      color: var(--yellow);
      display: block;
    }

    .hero-desc {
      font-size: 1.2rem;
      line-height: 1.4;
      margin-bottom: 1.5rem;
      color: var(--off-white);
      font-weight: 700;
      border-left: 6px solid var(--acid-green);
      padding-left: 1.2rem;
    }

    .hero-microcopy {
      font-size: 0.95rem;
      color: #b0afab;
      line-height: 1.5;
      margin-bottom: 2rem;
    }

    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 1.5rem;
    }

    .btn-brutal {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 1rem 2rem;
      font-size: 1.1rem;
      font-weight: 800;
      text-transform: uppercase;
      text-decoration: none;
      border: 3px solid var(--off-white);
      cursor: pointer;
      transition: transform 0.1s, box-shadow 0.1s;
    }

    .btn-cyan {
      background: var(--cyan);
      color: var(--deep-black);
      box-shadow: 6px 6px 0px var(--off-white);
    }
    .btn-cyan:hover {
      transform: translate(2px, 2px);
      box-shadow: 4px 4px 0px var(--off-white);
    }

    .btn-outline {
      background: transparent;
      color: var(--off-white);
      box-shadow: 6px 6px 0px var(--magenta);
    }
    .btn-outline:hover {
      transform: translate(2px, 2px);
      box-shadow: 4px 4px 0px var(--magenta);
      background: rgba(255, 43, 214, 0.1);
    }

    /* COMMAND STACK GRID PANEL */
    .command-stack-grid {
      background: var(--carbon-black);
      border: 4px solid var(--off-white);
      padding: 2rem;
      box-shadow: var(--neo-shadow-black);
      margin-bottom: 2.5rem;
    }

    .cs-title-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 3px solid var(--off-white);
      padding-bottom: 1rem;
      margin-bottom: 1.5rem;
    }

    .cs-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.2rem;
    }

    @media (max-width: 768px) {
      .cs-grid {
        grid-template-columns: 1fr;
      }
    }

    .cs-card {
      background: var(--yellow);
      color: var(--deep-black);
      border: 3px solid var(--off-white);
      padding: 1.5rem;
      box-shadow: 5px 5px 0px var(--deep-black);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;
      transition: all 0.2s ease;
    }

    .cs-card.offline {
      background: #1e1e1a;
      color: #777;
      border-color: #555;
      box-shadow: 5px 5px 0px rgba(0,0,0,0.3);
    }

    .cs-card-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 1rem;
    }

    .cs-card-name {
      font-size: 1.2rem;
      font-weight: 800;
    }

    .cs-pulse-indicator {
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: var(--deep-black);
      border: 2px solid var(--off-white);
    }

    .cs-pulse-indicator.active {
      background: var(--magenta);
      animation: core-pulse 1.5s infinite;
    }

    .cs-card.offline .cs-pulse-indicator {
      background: var(--red);
      animation: none;
    }

    @keyframes core-pulse {
      0% { box-shadow: 0 0 0 0 rgba(255, 43, 214, 0.7); }
      70% { box-shadow: 0 0 0 8px rgba(255, 43, 214, 0); }
      100% { box-shadow: 0 0 0 0 rgba(255, 43, 214, 0); }
    }

    .cs-metric-num {
      font-size: 2.2rem;
      font-weight: 800;
      line-height: 1;
      margin: 0.5rem 0;
    }

    .cs-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 0.5rem;
    }

    .cs-badge-label {
      background: var(--deep-black);
      color: var(--yellow);
      padding: 0.2rem 0.5rem;
      font-size: 0.7rem;
      font-weight: bold;
    }

    .cs-card.offline .cs-badge-label {
      background: #333;
      color: #777;
    }

    .cs-toggle-btn {
      background: var(--deep-black);
      color: var(--off-white);
      border: 2px solid var(--off-white);
      font-family: 'Share Tech Mono', monospace;
      font-size: 0.7rem;
      padding: 0.2rem 0.5rem;
      cursor: pointer;
      font-weight: bold;
      transition: all 0.1s ease;
    }

    .cs-toggle-btn:hover {
      background: var(--magenta);
      color: var(--off-white);
    }

    /* Interactive Tactical Terminal Panel */
    .terminal-container {
      background: var(--graphite);
      border: 4px solid var(--off-white);
      box-shadow: var(--neo-shadow-cyan);
      display: grid;
      grid-template-rows: auto 1fr;
      position: relative;
    }

    .locker-header {
      background: var(--carbon-black);
      border-bottom: 4px solid var(--off-white);
      padding: 1rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .locker-dots {
      display: flex;
      gap: 8px;
    }

    .locker-dot {
      width: 12px;
      height: 12px;
      border: 2px solid var(--off-white);
    }
    .locker-dot.red { background: var(--red); }
    .locker-dot.yellow { background: var(--yellow); }
    .locker-dot.green { background: var(--acid-green); }

    .terminal-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      min-height: 480px;
    }

    @media (max-width: 768px) {
      .terminal-grid {
        grid-template-columns: 1fr;
      }
    }

    .terminal-console-pane {
      padding: 1.5rem;
      border-right: 3px solid var(--off-white);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      background: var(--carbon-black);
    }

    @media (max-width: 768px) {
      .terminal-console-pane {
        border-right: none;
        border-bottom: 3px solid var(--off-white);
      }
    }

    .console-screen {
      background: var(--deep-black);
      border: 2px solid var(--off-white);
      padding: 1rem;
      font-family: 'Share Tech Mono', monospace;
      color: var(--acid-green);
      margin-bottom: 1rem;
      height: 250px;
      overflow-y: auto;
      font-size: 0.85rem;
      box-shadow: inset 0 0 10px rgba(182, 255, 0, 0.15);
    }

    .console-line {
      margin-bottom: 0.4rem;
      word-break: break-all;
    }

    .console-prefix {
      color: var(--magenta);
    }

    .terminal-controls-subgrid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 0.5rem;
      margin-bottom: 1rem;
    }

    .terminal-input-grp {
      display: flex;
      flex-direction: column;
      gap: 0.3rem;
    }

    .terminal-input-grp label {
      font-size: 0.7rem;
      color: var(--cyan);
      font-weight: bold;
    }

    .terminal-field {
      background: var(--deep-black);
      border: 2px solid var(--off-white);
      color: var(--off-white);
      padding: 0.4rem;
      font-family: 'Share Tech Mono', monospace;
      font-size: 0.8rem;
    }

    .terminal-workflow-selector {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 0.4rem;
      margin-bottom: 1rem;
    }

    .selector-btn {
      background: var(--graphite);
      border: 2px solid var(--off-white);
      color: var(--off-white);
      padding: 0.5rem;
      font-size: 0.75rem;
      cursor: pointer;
      font-weight: bold;
      transition: all 0.1s ease;
    }

    .selector-btn.active {
      background: var(--cyan);
      color: var(--deep-black);
      box-shadow: 2px 2px 0px var(--off-white);
    }

    .terminal-action-bar {
      display: flex;
      gap: 0.5rem;
    }

    .terminal-btn {
      flex: 1;
      padding: 0.75rem;
      font-weight: 800;
      border: 2px solid var(--off-white);
      cursor: pointer;
      font-size: 0.8rem;
    }

    .terminal-btn-trigger {
      background: var(--magenta);
      color: var(--off-white);
      box-shadow: 3px 3px 0px var(--deep-black);
    }

    .terminal-btn-trigger:hover {
      background: var(--off-white);
      color: var(--deep-black);
    }

    .terminal-payload-pane {
      background: var(--graphite);
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .payload-title-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.5rem;
    }

    .payload-code-area {
      background: var(--deep-black);
      border: 2px solid var(--off-white);
      padding: 1rem;
      font-family: 'Share Tech Mono', monospace;
      color: var(--cyan);
      font-size: 0.8rem;
      overflow-y: auto;
      height: 310px;
      white-space: pre-wrap;
      margin-bottom: 1rem;
    }

    .payload-btn-copy {
      background: var(--yellow);
      color: var(--deep-black);
      box-shadow: 3px 3px 0px var(--deep-black);
    }

    .payload-btn-copy:hover {
      background: var(--off-white);
    }

    /* High-Contrast Tally Lead Maximizer Component */
    .calculator-gate-container {
      background: var(--carbon-black);
      border: 4px solid var(--off-white);
      box-shadow: var(--neo-shadow-yellow);
      margin-bottom: 4rem;
      position: relative;
      overflow: hidden;
    }

    .gate-strip {
      background: var(--yellow);
      color: var(--deep-black);
      font-weight: 800;
      padding: 0.5rem 1rem;
      font-size: 0.85rem;
      letter-spacing: 1px;
      border-bottom: 4px solid var(--off-white);
    }

    .gate-grid {
      display: grid;
      grid-template-columns: 1.1fr 0.9fr;
    }

    @media (max-width: 1024px) {
      .gate-grid {
        grid-template-columns: 1fr;
      }
    }

    .calculator-preview-side {
      padding: 2.5rem;
      border-right: 4px solid var(--off-white);
      background: var(--graphite);
    }

    @media (max-width: 1024px) {
      .calculator-preview-side {
        border-right: none;
        border-bottom: 4px solid var(--off-white);
      }
    }

    .calc-input-group {
      margin-bottom: 1.2rem;
    }

    .calc-label {
      display: block;
      font-weight: bold;
      margin-bottom: 0.5rem;
      text-transform: uppercase;
      font-size: 0.9rem;
      color: var(--cyan);
    }

    .calc-input {
      width: 100%;
      background: var(--deep-black);
      border: 2px solid var(--off-white);
      padding: 0.8rem;
      color: var(--off-white);
      font-family: 'Space Grotesk', sans-serif;
      font-size: 1rem;
      outline: none;
    }

    .calc-input:focus {
      border-color: var(--yellow);
    }

    .calc-range {
      width: 100%;
      accent-color: var(--yellow);
      margin-top: 0.5rem;
    }

    .calc-result-box {
      margin-top: 1.5rem;
      background: var(--deep-black);
      border: 2px dashed var(--red);
      padding: 1.2rem;
      text-align: center;
      transition: all 0.3s ease;
    }

    .calc-result-box.unlocked {
      border: 2px dashed var(--acid-green);
    }

    .lead-gate-overlay {
      padding: 2.5rem;
      background: var(--carbon-black);
      display: flex;
      flex-direction: column;
      justify-content: center;
      position: relative;
    }

    .lead-gate-title {
      font-size: 2.2rem;
      font-weight: 800;
      text-transform: uppercase;
      line-height: 1;
      margin-bottom: 1rem;
      color: var(--yellow);
    }

    .lead-gate-desc {
      font-size: 0.95rem;
      line-height: 1.4;
      color: #ccc;
      margin-bottom: 1.5rem;
    }

    /* Embedded Simulated Tally Form CSS Overrides */
    .tally-form-override {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      border: 3px solid var(--cyan);
      padding: 1.5rem;
      background: var(--graphite);
      box-shadow: 6px 6px 0px rgba(0,0,0,0.5);
    }

    .tally-field-label {
      font-family: 'Share Tech Mono', monospace;
      font-size: 0.8rem;
      color: var(--magenta);
      font-weight: bold;
    }

    .tally-input {
      background: var(--deep-black);
      border: 3px solid var(--off-white);
      padding: 1rem;
      color: var(--off-white);
      font-family: 'Share Tech Mono', monospace;
      font-size: 1.1rem;
      outline: none;
      box-shadow: inset 3px 3px 0px rgba(0,0,0,0.5);
      width: 100%;
    }

    .tally-input:focus {
      border-color: var(--magenta);
    }

    .tally-submit-btn {
      background: var(--magenta);
      color: var(--off-white);
      border: 3px solid var(--off-white);
      padding: 1rem;
      font-weight: 800;
      font-size: 1.1rem;
      cursor: pointer;
      text-transform: uppercase;
      box-shadow: 4px 4px 0px var(--cyan);
      transition: all 0.1s;
    }

    .tally-submit-btn:hover {
      transform: translate(2px, 2px);
      box-shadow: 2px 2px 0px var(--cyan);
    }

    .gate-success-msg {
      background: rgba(182, 255, 0, 0.15);
      border: 3px solid var(--acid-green);
      padding: 1.5rem;
      color: var(--off-white);
      margin-top: 1rem;
    }

    /* Operational Statistics Grid */
    .stats-strip {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.5rem;
      margin-bottom: 4rem;
    }

    @media (max-width: 768px) {
      .stats-strip {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    .stat-card {
      background: var(--carbon-black);
      border: 3px solid var(--off-white);
      padding: 1.5rem;
      box-shadow: var(--neo-shadow-black);
      position: relative;
    }

    .stat-card::after {
      content: '';
      position: absolute;
      bottom: -3px;
      right: -3px;
      width: 15px;
      height: 15px;
      background: var(--off-white);
      border-top: 3px solid var(--deep-black);
      border-left: 3px solid var(--deep-black);
    }

    .stat-num {
      font-size: 3rem;
      font-weight: 800;
      line-height: 1;
      margin-bottom: 0.25rem;
    }

    .stat-num.c1 { color: var(--acid-green); }
    .stat-num.c2 { color: var(--cyan); }
    .stat-num.c3 { color: var(--magenta); }
    .stat-num.c4 { color: var(--yellow); }

    .stat-label {
      font-size: 0.85rem;
      font-weight: bold;
      color: var(--off-white);
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    /* Section Headers */
    .section-header {
      border-left: 8px solid var(--accent, var(--orange));
      padding-left: 1.5rem;
      margin-bottom: 3rem;
    }

    .section-eyebrow {
      color: var(--accent, var(--orange));
      font-size: 1.1rem;
      font-weight: 800;
      letter-spacing: 2px;
      margin-bottom: 0.5rem;
    }

    .section-title {
      font-size: 3.5rem;
      font-weight: 800;
      text-transform: uppercase;
      line-height: 0.95;
      letter-spacing: -1.5px;
    }

    .section-subtitle {
      font-size: 1.2rem;
      color: #bbb;
      max-width: 750px;
      margin-top: 0.75rem;
    }

    /* Search and Filter System Container */
    .terminal-filter-wrap {
      background: var(--carbon-black);
      border: 4px solid var(--off-white);
      padding: 2rem;
      margin-bottom: 3rem;
      box-shadow: var(--neo-shadow-black);
    }

    /* Command bar search style */
    .search-cmd-box {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: center;
      border: 3px solid var(--off-white);
      background: var(--deep-black);
      padding: 0.8rem 1.5rem;
      margin-bottom: 1.5rem;
    }

    .search-prompt {
      color: var(--cyan);
      font-weight: bold;
      font-size: 1.2rem;
      margin-right: 1rem;
    }

    .search-input {
      background: transparent;
      border: none;
      outline: none;
      color: var(--off-white);
      font-family: 'Share Tech Mono', monospace;
      font-size: 1.2rem;
      width: 100%;
    }

    /* Filter Chips Matrix */
    .filter-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 0.8rem;
    }

    .filter-chip {
      background: var(--graphite);
      color: var(--off-white);
      border: 2px solid var(--off-white);
      padding: 0.6rem 1.2rem;
      font-weight: bold;
      cursor: pointer;
      font-size: 0.9rem;
      transition: all 0.15s ease;
    }

    .filter-chip:hover {
      background: var(--off-white);
      color: var(--deep-black);
    }

    .filter-chip.active {
      background: var(--acid-green);
      color: var(--deep-black);
      box-shadow: 3px 3px 0px var(--cyan);
    }

    /* Dynamic Rendered Tool Card Grid */
    .weapons-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
      gap: 2rem;
      margin-bottom: 5rem;
    }

    @media (max-width: 480px) {
      .weapons-grid {
        grid-template-columns: 1fr;
      }
    }

    /* Brutalist Weapon Card */
    .weapon-card {
      background: var(--graphite);
      border: 4px solid var(--off-white);
      box-shadow: 6px 6px 0px rgba(0, 0, 0, 1);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      position: relative;
    }

    .weapon-card.dep-offline {
      opacity: 0.45;
      filter: grayscale(0.8);
      pointer-events: none;
    }

    .weapon-card.dep-offline::after {
      content: 'CONNECTION OUTAGE DETECTED';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) rotate(-12deg);
      background: var(--red);
      color: var(--off-white);
      font-family: 'Share Tech Mono', monospace;
      font-weight: 900;
      padding: 0.5rem 1rem;
      border: 3px solid var(--off-white);
      box-shadow: 4px 4px 0px var(--deep-black);
      z-index: 10;
      white-space: nowrap;
    }

    .weapon-card:hover {
      transform: translate(-4px, -4px);
      box-shadow: 10px 10px 0px var(--card-accent, var(--cyan));
    }

    .card-meta-top {
      border-bottom: 3px solid var(--off-white);
      padding: 1rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: var(--carbon-black);
    }

    .platform-badge {
      font-family: 'Share Tech Mono', monospace;
      font-size: 0.8rem;
      padding: 0.3rem 0.8rem;
      font-weight: bold;
      border: 2px solid var(--off-white);
    }

    .status-badge {
      font-size: 0.75rem;
      font-weight: bold;
      text-transform: uppercase;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .status-dot {
      width: 10px;
      height: 10px;
      border: 1px solid var(--off-white);
      display: inline-block;
    }

    .card-body {
      padding: 1.5rem;
      flex-grow: 1;
    }

    .card-cat {
      font-size: 0.8rem;
      color: var(--card-accent, var(--cyan));
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 0.5rem;
    }

    .card-title {
      font-size: 1.8rem;
      font-weight: 800;
      line-height: 1.1;
      margin-bottom: 1rem;
      text-transform: uppercase;
    }

    .card-desc {
      font-size: 0.95rem;
      color: #cfceca;
      line-height: 1.4;
      margin-bottom: 1.5rem;
    }

    /* Interactive Command Stack Grid on Weapon Cards */
    .command-stack {
      background: var(--deep-black);
      border-top: 2px solid var(--off-white);
      padding: 0.8rem 1.2rem;
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
    }

    .command-stack-title {
      font-size: 0.7rem;
      color: #8c8b88;
      font-weight: bold;
      letter-spacing: 1px;
    }

    .stack-badges-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 0.4rem;
    }

    .stack-badge {
      background: var(--yellow);
      color: var(--deep-black);
      border: 1px solid var(--deep-black);
      padding: 0.25rem;
      text-align: center;
      font-size: 0.65rem;
      font-weight: 900;
      font-family: 'Share Tech Mono', monospace;
    }

    .stack-badge.offline {
      background: #3a3830;
      color: #77756f;
    }

    /* Bottom action tier of cards */
    .card-actions {
      border-top: 3px solid var(--off-white);
      background: var(--carbon-black);
      padding: 1rem;
      display: grid;
      grid-template-columns: 1.2fr 1fr;
      gap: 0.8rem;
    }

    .btn-card {
      padding: 0.6rem 1rem;
      font-size: 0.85rem;
      font-weight: 800;
      text-transform: uppercase;
      text-align: center;
      text-decoration: none;
      border: 2px solid var(--off-white);
      transition: all 0.1s ease;
    }

    .btn-card-launch {
      background: var(--card-accent, var(--cyan));
      color: var(--deep-black);
    }
    .btn-card-launch:hover {
      background: var(--off-white);
      color: var(--deep-black);
    }

    .btn-card-secondary {
      background: transparent;
      color: var(--off-white);
    }
    .btn-card-secondary:hover {
      background: rgba(255, 255, 255, 0.1);
    }

    /* Dynamic Pipeline Simulation Section */
    .pipeline-dashboard {
      background: var(--graphite);
      border: 4px solid var(--off-white);
      box-shadow: var(--neo-shadow-green);
      padding: 2.5rem;
      margin-bottom: 5rem;
    }

    .pipeline-grid {
      display: grid;
      grid-template-columns: 1.1fr 0.9fr;
      gap: 2.5rem;
    }

    @media (max-width: 900px) {
      .pipeline-grid {
        grid-template-columns: 1fr;
      }
    }

    .pipeline-interactive {
      background: var(--carbon-black);
      border: 3px solid var(--off-white);
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .pipeline-step-box {
      border-left: 4px solid var(--acid-green);
      padding-left: 1rem;
      margin-bottom: 1.5rem;
    }

    .pipeline-step-title {
      font-size: 1.1rem;
      font-weight: 800;
      color: var(--acid-green);
    }

    .pipeline-step-desc {
      font-size: 0.9rem;
      color: #ccc;
      margin-top: 0.25rem;
    }

    .pipeline-trigger-btn {
      width: 100%;
      background: var(--acid-green);
      color: var(--deep-black);
      border: 3px solid var(--off-white);
      padding: 1rem;
      font-size: 1.1rem;
      font-weight: 800;
      text-transform: uppercase;
      cursor: pointer;
      box-shadow: 4px 4px 0px var(--magenta);
    }

    .pipeline-trigger-btn:hover {
      background: var(--off-white);
      box-shadow: 2px 2px 0px var(--magenta);
    }

    /* Stripe Premium Gate Widget */
    .premium-license-gate {
      background: var(--carbon-black);
      border: 3px solid var(--off-white);
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .stripe-button {
      background: var(--blue);
      color: var(--off-white);
      border: 3px solid var(--off-white);
      padding: 1rem;
      font-size: 1.1rem;
      font-weight: 800;
      text-transform: uppercase;
      cursor: pointer;
      box-shadow: 4px 4px 0px var(--yellow);
      margin-top: 1rem;
    }

    .stripe-button:hover {
      background: var(--off-white);
      color: var(--deep-black);
    }

    .api-response-window {
      background: var(--deep-black);
      border: 2px solid var(--off-white);
      padding: 0.8rem;
      font-family: 'Share Tech Mono', monospace;
      font-size: 0.8rem;
      color: var(--acid-green);
      height: 120px;
      overflow-y: auto;
      margin-top: 1rem;
    }

    /* Stack Platform Matrix */
    .matrix-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 2rem;
      margin-bottom: 5rem;
    }

    @media (max-width: 900px) {
      .matrix-grid {
        grid-template-columns: 1fr;
      }
    }

    .matrix-card {
      background: var(--carbon-black);
      border: 3px solid var(--off-white);
      padding: 2rem;
      box-shadow: var(--neo-shadow-black);
      position: relative;
    }

    .matrix-icon-block {
      width: 50px;
      height: 50px;
      border: 3px solid var(--off-white);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 900;
      font-size: 1.5rem;
      margin-bottom: 1.5rem;
    }

    .matrix-title {
      font-size: 1.5rem;
      font-weight: 800;
      margin-bottom: 0.75rem;
      text-transform: uppercase;
    }

    .matrix-desc {
      color: #b3b2ae;
      font-size: 0.95rem;
      line-height: 1.5;
    }

    /* Code Block Documentation Matrix */
    .api-stencils-panel {
      background: var(--carbon-black);
      border: 4px solid var(--off-white);
      box-shadow: var(--neo-shadow-magenta);
      padding: 3rem;
      margin-bottom: 5rem;
    }

    .code-tabs {
      display: flex;
      gap: 0.5rem;
      margin-bottom: 1rem;
      border-bottom: 2px solid var(--off-white);
      padding-bottom: 0.5rem;
      flex-wrap: wrap;
    }

    .code-tab {
      background: transparent;
      border: 2px solid var(--off-white);
      color: var(--off-white);
      padding: 0.5rem 1rem;
      font-family: 'Share Tech Mono', monospace;
      font-weight: bold;
      cursor: pointer;
    }

    .code-tab.active {
      background: var(--magenta);
      color: var(--off-white);
      box-shadow: 2px 2px 0px var(--cyan);
    }

    .stencil-code-display {
      background: var(--deep-black);
      border: 2px solid var(--off-white);
      padding: 1.5rem;
      font-family: 'Share Tech Mono', monospace;
      color: #00E5FF;
      font-size: 0.85rem;
      overflow-x: auto;
      white-space: pre;
    }

    /* Use Cases Grid */
    .usecase-layout {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 2rem;
      margin-bottom: 5rem;
    }

    @media (max-width: 768px) {
      .usecase-layout {
        grid-template-columns: 1fr;
      }
    }

    .usecase-card {
      border: 3px solid var(--off-white);
      background: var(--graphite);
      padding: 2rem;
      display: flex;
      gap: 1.5rem;
      box-shadow: var(--neo-shadow-black);
    }

    .usecase-num {
      font-size: 2rem;
      font-weight: 900;
      color: var(--yellow);
      font-family: 'Share Tech Mono', monospace;
      line-height: 1;
    }

    .usecase-title {
      font-size: 1.3rem;
      font-weight: 800;
      margin-bottom: 0.5rem;
      text-transform: uppercase;
    }

    .usecase-desc {
      font-size: 0.95rem;
      color: #b0afab;
      line-height: 1.4;
    }

    /* Rules Manifesto Section */
    .manifesto-panel {
      background: var(--carbon-black);
      border: 4px solid var(--off-white);
      box-shadow: var(--neo-shadow-magenta);
      padding: 3rem;
      margin-bottom: 5rem;
    }

    .manifesto-header {
      font-size: 2.2rem;
      font-weight: 800;
      text-transform: uppercase;
      margin-bottom: 2rem;
      border-bottom: 4px solid var(--off-white);
      padding-bottom: 1rem;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
    }

    .rule-row {
      display: grid;
      grid-template-columns: 100px 1.5fr 2fr;
      gap: 2rem;
      border-bottom: 2px solid var(--graphite);
      padding: 1.5rem 0;
      align-items: center;
    }

    @media (max-width: 768px) {
      .rule-row {
        grid-template-columns: 1fr;
        gap: 0.5rem;
      }
    }

    .rule-num {
      font-family: 'Share Tech Mono', monospace;
      font-size: 1.3rem;
      color: var(--acid-green);
      font-weight: bold;
    }

    .rule-title {
      font-weight: 800;
      font-size: 1.25rem;
      text-transform: uppercase;
      color: var(--off-white);
    }

    .rule-desc {
      color: #9f9e9a;
      font-size: 0.95rem;
      line-height: 1.4;
    }

    /* CTA Section */
    .mega-cta {
      background: var(--blue);
      border: 4px solid var(--off-white);
      box-shadow: 10px 10px 0px var(--magenta);
      padding: 4rem 3rem;
      text-align: center;
      position: relative;
      margin-bottom: 6rem;
    }

    .mega-cta-title {
      font-size: 4rem;
      font-weight: 800;
      line-height: 1;
      text-transform: uppercase;
      margin-bottom: 1.5rem;
    }

    .mega-cta-sub {
      font-size: 1.4rem;
      max-width: 800px;
      margin: 0 auto 3rem auto;
      font-weight: bold;
      color: var(--off-white);
    }

    .mega-cta-actions {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 1.5rem;
    }

    /* Terminal Footer */
    footer {
      background: var(--carbon-black);
      border-top: 4px solid var(--off-white);
      padding: 3rem 2rem;
      font-family: 'Share Tech Mono', monospace;
    }

    .footer-grid {
      max-width: 1400px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 2fr 1fr 1fr;
      gap: 4rem;
    }

    @media (max-width: 768px) {
      .footer-grid {
        grid-template-columns: 1fr;
        gap: 2rem;
      }
    }

    .footer-brand {
      font-size: 1.5rem;
      font-weight: bold;
      color: var(--acid-green);
      text-transform: uppercase;
    }

    .footer-col-title {
      color: var(--cyan);
      font-weight: bold;
      margin-bottom: 1.5rem;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .footer-links {
      list-style-type: none;
    }

    .footer-links li {
      margin-bottom: 0.8rem;
    }

    .footer-links a {
      color: #8c8b88;
      text-decoration: none;
      transition: color 0.15s ease;
    }

    .footer-links a:hover {
      color: var(--off-white);
    }

    .footer-bottom {
      border-top: 2px solid var(--graphite);
      max-width: 1400px;
      margin: 3rem auto 0 auto;
      padding-top: 1.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.85rem;
      color: #666;
    }

    /* Dynamic UI Empty State */
    .empty-state {
      background: var(--graphite);
      border: 3px dashed var(--off-white);
      padding: 4rem 2rem;
      text-align: center;
      grid-column: 1 / -1;
    }

    .empty-title {
      font-size: 2rem;
      font-weight: 800;
      color: var(--red);
      margin-bottom: 1rem;
    }

    .empty-desc {
      color: #9c9b98;
      font-size: 1.1rem;
    }

    /* Active Highlight styles for platform badges */
    .badge-gpt { background: var(--cyan); color: var(--deep-black); }
    .badge-gemini { background: var(--magenta); color: var(--off-white); }
    .badge-studio { background: var(--orange); color: var(--deep-black); }
    .badge-static { background: var(--blue); color: var(--off-white); }
    .badge-prompt { background: var(--yellow); color: var(--deep-black); }

  </style>
</head>
<body>

  <!-- STICKY TOP NAVIGATION BAR -->
  <nav class="terminal-nav">
    <div class="brand-group">
      <div class="brand-logo">AGENT_ARSENAL</div>
      <div class="brand-meta mono">[ REPO: ai-agent-arsenal ]</div>
    </div>
    <div class="nav-links">
      <a href="#tactical-terminal" class="nav-link mono">TAC_TERMINAL</a>
      <a href="#lead-maximizer" class="nav-link mono">FINTECH_GATE</a>
      <a href="#pipeline-section" class="nav-link mono">PIPELINE_MONITOR</a>
      <a href="#directory" class="nav-link mono">WEAPONS_MATRIX</a>
      <a href="#api-documentation" class="nav-link mono">API_STENCILS</a>
      <a href="https://github.com/jasonfeimster/ai-agent-arsenal" target="_blank" class="nav-cta mono">GITHUB_REPO</a>
    </div>
  </nav>

  <!-- MAIN WRAPPER -->
  <div class="container">

    <!-- TOP GRID: HERO & TACTICAL TERMINAL -->
    <div class="grid-dashboard-top">
      
      <!-- HERO SECTION -->
      <header class="hero-content">
        <div class="corner-tag mono">STATUS: SECURED & OPERATIONAL</div>
        
        <div class="hero-eyebrow mono">THE OPERATOR’S AI TOOL ARMORY</div>
        
        <h1 class="hero-title">
          <span class="accent-1">AI Agent</span>
          <span class="accent-2">Arsenal</span>
        </h1>

        <div class="hero-desc">
          A tactical directory of CustomGPTs, Gemini Gems, AI Studio apps, prompt systems, fintech calculators, and operator-grade AI tools.
        </div>

        <div class="hero-microcopy">
          No bloated SaaS theater. No “AI will change everything” TED Talk fog machine. Just useful tools, sharp prompts, deployable workflows, and digital weapons for founders, funding brokers, ecommerce sellers, affiliate marketers, and small business owners trying to build, fund, and survive modern commerce.
        </div>

        <div class="hero-actions">
          <a href="#directory" class="btn-brutal btn-cyan">Explore the Arsenal</a>
          <a href="https://github.com/jasonfeimster/ai-agent-arsenal" target="_blank" class="btn-brutal btn-outline">Submit a Tool</a>
        </div>
      </header>

      <!-- INTERACTIVE TACTICAL TERMINAL & PAYLOAD GENERATOR -->
      <section id="tactical-terminal" class="terminal-container">
        <div class="locker-header">
          <div class="locker-dots">
            <div class="locker-dot red"></div>
            <div class="locker-dot yellow"></div>
            <div class="locker-dot green"></div>
          </div>
          <span class="mono" style="font-size: 0.8rem; color: var(--cyan);">TACTICAL n8n WORKFLOW TERMINAL v2.5</span>
        </div>
        
        <div class="terminal-grid">
          <!-- Console log output -->
          <div class="terminal-console-pane">
            <div class="console-screen" id="consoleScreen">
              <div class="console-line"><span class="console-prefix">></span> INITIALIZING ARSENAL WEBHOOK CLIENT...</div>
              <div class="console-line"><span class="console-prefix">></span> READY FOR OPERATIONAL PILOTING.</div>
              <div class="console-line"><span class="console-prefix">></span> LOADED STENCIL ROUTINGS SUCCESSFULLY.</div>
            </div>

            <!-- Dynamic Input Customizer for the payload generator -->
            <div class="terminal-controls-subgrid">
              <div class="terminal-input-grp">
                <label class="mono">Agent Target ID</label>
                <input type="text" id="termAgentId" class="terminal-field" value="gemini_pro_finance_01" oninput="updateLivePayloadFromInputs()">
              </div>
              <div class="terminal-input-grp">
                <label class="mono">Prompt Input Override</label>
                <input type="text" id="termPrompt" class="terminal-field" value="Analyze runway logic" oninput="updateLivePayloadFromInputs()">
              </div>
            </div>

            <div class="terminal-workflow-selector">
              <button class="selector-btn active" onclick="selectWorkflow('agent-test')">POST: Agent Test</button>
              <button class="selector-btn" onclick="selectWorkflow('lead-sync')">POST: Tally Sync</button>
              <button class="selector-btn" onclick="selectWorkflow('notion-archive')">NOTION DIRECTORY</button>
              <button class="selector-btn" onclick="selectWorkflow('supabase-guard')">STRIPE-SUPABASE</button>
            </div>

            <div class="terminal-action-bar">
              <button class="terminal-btn terminal-btn-trigger mono" onclick="triggerWebhookMock()">TRIGGER WEBHOOK</button>
            </div>
          </div>

          <!-- Live Payload window -->
          <div class="terminal-payload-pane">
            <div class="payload-title-bar">
              <span class="mono" style="font-size:0.75rem; color:var(--yellow);" id="payloadTypeLabel">PAYLOAD SCHEMA: Agent-Test</span>
              <span class="mono" style="font-size:0.65rem; color:#aaa;">JSON FORMAT</span>
            </div>
            <div class="payload-code-area" id="payloadCodeArea">{
  "action": "trigger-agent-test",
  "endpoint": "/api/v1/trigger-agent-test",
  "payload": {
    "test_agent_id": "gemini_pro_finance_01",
    "prompt_override": "Analyze runway logic",
    "timestamp": "2025-10-24T12:00:00Z",
    "api_key": "SECURE_N8N_KEY"
  }
}</div>
            <button class="terminal-btn payload-btn-copy mono" onclick="copyPayload()">COPY JSON PAYLOAD</button>
          </div>
        </div>
      </section>
    </div>

    <!-- INTERACTIVE COMMAND STACK GRID (NEON-YELLOW READY MODULES WITH SERVICE LIVE-SWITCH CONTROLS) -->
    <section class="command-stack-grid">
      <div class="cs-title-bar">
        <div>
          <span class="mono" style="color: var(--cyan); font-weight: 800; font-size: 0.9rem;">DEPENDENCY MAP</span>
          <h3 class="mono" style="font-size: 1.8rem; line-height: 1; margin-top: 0.2rem;">API Connections Matrix</h3>
        </div>
        <div class="mono" id="systemStatusLabel" style="font-size: 0.8rem; background: var(--deep-black); color: var(--acid-green); padding: 0.4rem 0.8rem; border: 2px solid var(--off-white);">
          SYSTEMS_STABLE: 100%
        </div>
      </div>

      <div class="cs-grid">
        <!-- ChatGPT Node -->
        <div class="cs-card" id="csCardGPT">
          <div class="cs-card-header">
            <span class="cs-card-name mono">ChatGPT Core API</span>
            <div class="cs-pulse-indicator active" id="pulseGPT"></div>
          </div>
          <div>
            <div class="cs-metric-num mono" id="csValGPT">99.9%</div>
            <div class="cs-footer">
              <span class="cs-badge-label mono" id="stateLabelGPT">STATE: OPERATIONAL</span>
              <button class="cs-toggle-btn" onclick="toggleDependencyConnection('chatgpt')">TOGGLE</button>
            </div>
          </div>
        </div>

        <!-- Notion CRM Node -->
        <div class="cs-card" id="csCardNotion">
          <div class="cs-card-header">
            <span class="cs-card-name mono">Notion DB Pipeline</span>
            <div class="cs-pulse-indicator active" id="pulseNotion"></div>
          </div>
          <div>
            <div class="cs-metric-num mono" id="csValNotion">READY</div>
            <div class="cs-footer">
              <span class="cs-badge-label mono" id="stateLabelNotion">STATE: SYNC_ESTABLISHED</span>
              <button class="cs-toggle-btn" onclick="toggleDependencyConnection('notion')">TOGGLE</button>
            </div>
          </div>
        </div>

        <!-- Supabase API Node -->
        <div class="cs-card" id="csCardSupa">
          <div class="cs-card-header">
            <span class="cs-card-name mono">Supabase Edge Engine</span>
            <div class="cs-pulse-indicator active" id="pulseSupa"></div>
          </div>
          <div>
            <div class="cs-metric-num mono" id="csValSupa">SECURED</div>
            <div class="cs-footer">
              <span class="cs-badge-label mono" id="stateLabelSupa">STATE: GUARD_ENFORCED</span>
              <button class="cs-toggle-btn" onclick="toggleDependencyConnection('supabase')">TOGGLE</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- PUNCHY STATS STRIP -->
    <div class="stats-strip">
      <div class="stat-card">
        <div class="stat-num c1" id="statCardToolsCount">10</div>
        <div class="stat-label">AI Agent Tools</div>
      </div>
      <div class="stat-card">
        <div class="stat-num c2">3</div>
        <div class="stat-label">Core Integrations</div>
      </div>
      <div class="stat-card">
        <div class="stat-num c3" id="statLeadsCount">0</div>
        <div class="stat-label">Leads Processed</div>
      </div>
      <div class="stat-card">
        <div class="stat-num c4" id="statStatusMsg">ONLINE</div>
        <div class="stat-label">Tactical Operator State</div>
      </div>
    </div>

    <!-- HIGH-CONTRAST TALLY LEAD MAXIMIZER (GATED FINTECH CALCULATOR WITH EMBEDDED CSS OVERRIDES) -->
    <section id="lead-maximizer">
      <div class="section-header" style="--accent: var(--yellow);">
        <div class="section-eyebrow mono">HIGH-CONVERSION TALLY LEAD MAXIMIZER</div>
        <h2 class="section-title">Fintech Runway & SBA Qualification Engine</h2>
        <p class="section-subtitle">Unlock immediate business viability feedback. Enter your baseline metrics to compute indicative borrowing benchmarks instantly.</p>
      </div>

      <div class="calculator-gate-container">
        <div class="gate-strip mono">SYSTEM GATEWAYS ACTIVE // DETECTING OPERATOR REVENUE PATTERNS</div>
        <div class="gate-grid">
          
          <!-- Left side: Locked/Unlocked Calculator Engine -->
          <div class="calculator-preview-side">
            <div class="calc-input-group">
              <label class="calc-label">Monthly Topline Revenue ($) <span id="valLabelRevenue" class="mono" style="color:var(--magenta); float:right;">$85,000</span></label>
              <input type="range" class="calc-range" id="calcRevenue" min="5000" max="1000000" step="5000" value="85000" disabled oninput="calculateRealtimeRunway()">
            </div>
            <div class="calc-input-group">
              <label class="calc-label">Total Debt Outstandings ($) <span id="valLabelDebt" class="mono" style="color:var(--magenta); float:right;">$12,000</span></label>
              <input type="range" class="calc-range" id="calcDebt" min="0" max="500000" step="2000" value="12000" disabled oninput="calculateRealtimeRunway()">
            </div>
            <div class="calc-input-group">
              <label class="calc-label">Months Operating <span id="valLabelMonths" class="mono" style="color:var(--magenta); float:right;">24 Months</span></label>
              <input type="range" class="calc-range" id="calcMonths" min="1" max="120" step="1" value="24" disabled oninput="calculateRealtimeRunway()">
            </div>

            <div class="calc-result-box" id="calcLockerMessage">
              <span class="mono" style="font-size: 0.85rem; color: var(--red); display: block; margin-bottom: 0.5rem;">[ LOCKED IN SECURE COGNITIVE REVOLUTION GATE ]</span>
              <p style="font-size: 0.8rem; color:#aaa; margin-bottom: 1rem;">Complete the tactical lead gate form on the right to unlock live parameter adjusters.</p>
              <button class="terminal-btn mono" style="background:var(--yellow); color: var(--deep-black); cursor: not-allowed;" disabled>CALCULATE INDICATIVE RUNWAY</button>
            </div>
          </div>

          <!-- Right side: Tactical Tally & Wix Lead Gate Overlay (Simulating Tally style with overrides) -->
          <div class="lead-gate-overlay" id="tallyLeadGate">
            <div class="lead-gate-title">TACTICAL EMAIL GATEWAY</div>
            <p class="lead-gate-desc">
              Premium fintech calculators are locked behind security gates. Input your corporate operational email to route metrics via <span class="mono" style="color: var(--magenta);">POST /api/v1/tally-lead-sync</span> directly to Wix & Notion CRM pipelines.
            </p>

            <!-- Embedded Tally Custom Form Simulation -->
            <form class="tally-form-override" onsubmit="handleTallyLeadSync(event)">
              <div>
                <label class="tally-field-label mono">Full Name *</label>
                <input type="text" id="leadName" class="tally-input" placeholder="Operator Name" required>
              </div>
              <div>
                <label class="tally-field-label mono">Corporate Operational Email *</label>
                <input type="email" id="leadEmail" class="tally-input" placeholder="operator@firm-name.com" required>
              </div>
              <button type="submit" class="tally-submit-btn mono">UNLOX FINTECH CALCULATOR</button>
            </form>
          </div>

          <!-- Successful Gate Access Mode -->
          <div class="lead-gate-overlay" id="gateUnlockedPane" style="display: none;">
            <div class="lead-gate-title" style="color: var(--acid-green);">ACCESS GRANTED</div>
            <p class="lead-gate-desc">
              Fintech parameters authorized. Data synchronized with Master CRM database successfully. Adjust the parameter sliders on the left dynamically.
            </p>
            <div class="gate-success-msg" style="display: block;">
              <span class="mono" style="font-weight: bold; color: var(--acid-green);">[ SYSTEM OUTPUT ]</span><br>
              • Max Borrowing Base: <span id="outBorrowBase">$0</span><br>
              • Debt-to-Revenue Ratio: <span id="outDebtRatio">0%</span><br>
              • Pre-Qualification Status: <span id="outQual" style="font-weight: bold;">STANDBY</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- AUTOMATION PIPELINES (N8N TO NOTION & STRIPE GATEWAY) -->
    <section id="pipeline-section" class="pipeline-dashboard">
      <div class="section-header" style="--accent: var(--acid-green);">
        <div class="section-eyebrow mono">AI INTEGRATION ARCHITECTURES</div>
        <h2 class="section-title">N8N to Notion Directory & Stripe API Guard</h2>
        <p class="section-subtitle">Real-time mock interface for active data ingestion loops feeding weapon directory cards.</p>
      </div>

      <div class="pipeline-grid">
        <!-- N8N to Notion Auto-Archive -->
        <div class="pipeline-interactive">
          <div>
            <div class="payload-title-bar" style="margin-bottom: 1rem;">
              <span class="mono" style="color: var(--acid-green); font-weight: 800;">N8n to Notion Pipeline</span>
              <span class="mono" style="color: var(--magenta);">SYNC_LOG</span>
            </div>
            
            <div class="pipeline-step-box">
              <div class="pipeline-step-title">1. MASTER NOTION DATABASE DIRECTORY INGESTION</div>
              <div class="pipeline-step-desc">Automatically logs new custom agent weapons dynamically as they are developed by Jason Feimster.</div>
            </div>

            <div class="pipeline-step-box" style="border-color: var(--cyan); margin-bottom: 2rem;">
              <div class="pipeline-step-title">2. DYNAMIC BADGE-CARD CONVERTER</div>
              <div class="pipeline-step-desc">Formats Notion database properties into fully loaded responsive cyber-badge cards instantenously.</div>
            </div>
          </div>

          <button class="pipeline-trigger-btn mono" onclick="triggerNotionSync()">RUN AUTO-ARCHIVE INGESTION PIPELINE</button>
        </div>

        <!-- Stripe-Gated Supabase API Guard -->
        <div class="premium-license-gate">
          <div>
            <div class="payload-title-bar" style="margin-bottom: 1rem;">
              <span class="mono" style="color: var(--blue); font-weight: 800;">Stripe-Gated Supabase API Guard</span>
              <span class="mono" style="color: var(--yellow);">SECURITY_GATEWAY</span>
            </div>
            <p style="font-size:0.9rem; line-height: 1.4; color: #ccc;">
              Delivers secure JSON API web tokens for Custom Gems and custom prompt pipelines strictly upon verification of active Stripe transactions. Edge Functions protect the core database schemas.
            </p>
          </div>

          <div class="api-response-window" id="apiGuardConsole">
            API GUARD CONSOLE STATE: SECURED<br>
            Awaiting licensing verification events...
          </div>

          <button class="stripe-button mono" onclick="triggerStripeCheckoutSimulator()">Simulate Stripe Success ($49.00)</button>
        </div>
      </div>
    </section>

    <!-- SEARCH & FILTER DIRECTORY (WITH INTEGRATED COMMAND STACK MATRIX) -->
    <section id="directory" style="margin-bottom: 6rem;">
      <div class="section-header" style="--accent: var(--cyan);">
        <div class="section-eyebrow mono">ARMORY DATABASE</div>
        <h2 class="section-title">Search The Arsenal Directory</h2>
        <p class="section-subtitle">Live query matrix with real-time operational readiness states indicating connected dependency nodes.</p>
      </div>

      <!-- FILTER TERMINAL MATRIX -->
      <div class="terminal-filter-wrap">
        <div class="search-cmd-box">
          <span class="search-prompt mono">> SEARCH_ARSENAL:</span>
          <input type="text" id="searchInput" class="search-input" placeholder="Search by keywords, target metrics, or platform architectures...">
        </div>
        
        <div class="filter-grid" id="filterMatrix">
          <button class="filter-chip active mono" data-filter="all">ALL_WEAPONS [10]</button>
          <button class="filter-chip mono" data-filter="CustomGPT">CUSTOMGPTs</button>
          <button class="filter-chip mono" data-filter="Gemini Gem">GEMINI_GEMS</button>
          <button class="filter-chip mono" data-filter="AI Studio App">AI_STUDIO</button>
          <button class="filter-chip mono" data-filter="Static App">STATIC_APPS</button>
          <button class="filter-chip mono" data-filter="Vercel App">VERCEL_APPS</button>
          <button class="filter-chip mono" data-filter="Prompt System">PROMPTS</button>
          <button class="filter-chip mono" data-filter="Funding & Capital">FUNDING_CAPITAL</button>
          <button class="filter-chip mono" data-filter="Cash Flow">CASH_FLOW</button>
          <button class="filter-chip mono" data-filter="Business Credit">BIZ_CREDIT</button>
          <button class="filter-chip mono" data-filter="Founder Ops">FOUNDER_OPS</button>
        </div>
      </div>

      <!-- TARGET ARSENAL GRID (Cards featuring Neon-Yellow status cards for API dependencies) -->
      <div class="weapons-grid" id="mainArmoryGrid">
        <!-- Dynamically rendered list -->
      </div>
    </section>

    <!-- WEBHOOKS & ACTIONS API ROUTINGS STENCILS -->
    <section id="api-documentation" class="api-stencils-panel">
      <div class="section-header" style="--accent: var(--magenta);">
        <div class="section-eyebrow mono">INTEGRATION DOCS</div>
        <h2 class="section-title">Stencils & API Routings</h2>
        <p class="section-subtitle">Direct, copyable routing configurations for standard integrations including raw endpoint signatures.</p>
      </div>

      <div class="code-tabs">
        <button class="code-tab active" onclick="switchStencil('trigger-agent-test')">POST /api/v1/trigger-agent-test</button>
        <button class="code-tab" onclick="switchStencil('tally-lead-sync')">POST /api/v1/tally-lead-sync</button>
        <button class="code-tab" onclick="switchStencil('notion-pipeline')">Notion Ingestion Loop</button>
        <button class="code-tab" onclick="switchStencil('stripe-guard')">Stripe Supabase Logic</button>
      </div>

      <div class="stencil-code-display" id="stencilCodeArea">Loading API Stencils...</div>
    </section>

    <!-- USE CASE TARGETING SECTION -->
    <section style="margin-bottom: 6rem;">
      <div class="section-header" style="--accent: var(--yellow);">
        <div class="section-eyebrow mono">PRACTICAL SCENARIOS</div>
        <h2 class="section-title">Built for People Who Actually Ship</h2>
        <p class="section-subtitle">These are custom engineering solutions tailored specifically to key target cohorts of founders, funding experts, and high-frequency operators.</p>
      </div>

      <div class="usecase-layout">
        <div class="usecase-card">
          <div class="usecase-num">01</div>
          <div>
            <h3 class="usecase-title">Find Funding Tools for Business Owners</h3>
            <p class="usecase-desc">Instantly audit financial statements, identify capital limits, and verify exact requirements before presenting files to strict institutional underwriters.</p>
          </div>
        </div>

        <div class="usecase-card">
          <div class="usecase-num">02</div>
          <div>
            <h3 class="usecase-title">Build Affiliate Loan Broker Workflows</h3>
            <p class="usecase-desc">Configure automated qualifying agents to parse client bank files on high-traffic landing pages. Instantly output indicative terms for fast commissions.</p>
          </div>
        </div>

        <div class="usecase-card">
          <div class="usecase-num">03</div>
          <div>
            <h3 class="usecase-title">Package AI Tools as Lead Magnets</h3>
            <p class="usecase-desc">Use our templates to stand up clean, responsive client-facing calculators that capture organic traffic and feed real-time customer data directly to your API.</p>
          </div>
        </div>

        <div class="usecase-card">
          <div class="usecase-num">04</div>
          <div>
            <h3 class="usecase-title">Track AI Prototypes Across Platforms</h3>
            <p class="usecase-desc">Maintain full inventory control of your business logic. Migrate rules from OpenAI's stack straight to Gemini models or static JS without loss of performance.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- OPERATING PRINCIPLES MANIFESTO -->
    <section id="operating-rules" style="margin-bottom: 6rem;">
      <div class="section-header" style="--accent: var(--red);">
        <div class="section-eyebrow mono">COGNITIVE MANIFESTO</div>
        <h2 class="section-title">Rules of the Arsenal</h2>
        <p class="section-subtitle">No fluff, no theater. This directory runs on foundational code and operating performance principles built for actual operators.</p>
      </div>

      <div class="manifesto-panel">
        <div class="manifesto-header">
          <span>OPERATOR COMMANDMENTS v1.0</span>
          <span class="mono" style="font-size: 0.9rem; color: var(--red);">SYSTEM STATUS: LOCKED</span>
        </div>

        <div class="rule-row">
          <div class="rule-num">RULE_01</div>
          <div class="rule-title">Solves Real Problems Only</div>
          <div class="rule-desc">Every single tool in this system must eliminate a distinct calculation bottleneck or administrative friction point. If it serves no workflow purpose, it goes in the trash.</div>
        </div>

        <div class="rule-row">
          <div class="rule-num">RULE_02</div>
          <div class="rule-title">Agents Need a Clear CTA</div>
          <div class="rule-desc">An interactive agent without a path of action is just a database query. Every tool outputs distinct steps, immediate metrics, or an exportable framework.</div>
        </div>

        <div class="rule-row">
          <div class="rule-num">RULE_03</div>
          <div class="rule-title">Prompts Are Fixed Assets</div>
          <div class="rule-desc">Prompts are not chat toys. They are structured instructions. We treat prompt design like compiling software: versioned, structured, and predictable.</div>
        </div>

        <div class="rule-row">
          <div class="rule-num">RULE_04</div>
          <div class="rule-title">Prototype Fast, Document Faster</div>
          <div class="rule-desc">Code is cheap; clear architecture systems are gold. We publish logic transparently so operators can fork, edit, and launch custom derivatives instantly.</div>
        </div>

        <div class="rule-row">
          <div class="rule-num">RULE_05</div>
          <div class="rule-title">Focus on Real Revenue Vibe</div>
          <div class="rule-desc">If a utility does not save clock cycles, build credibility, qualify target leads, or clear up capital cash flows, it does not belong in this armory.</div>
        </div>
      </div>
    </section>

    <!-- HEAVY CALL-TO-ACTION PANEL -->
    <section class="mega-cta">
      <div class="corner-tag mono" style="background: var(--yellow); color: var(--deep-black);">ARMORY ACTIVE</div>
      <h2 class="mega-cta-title">Don’t just collect AI toys.<br>Build an arsenal.</h2>
      <p class="mega-cta-sub">
        Every GPT, Gem, prompt, and utility should earn its keep. Download the config schemas, fork the repository, and scale your operations now.
      </p>
      <div class="mega-cta-actions">
        <a href="#directory" class="btn-brutal btn-cyan">Explore All Tools</a>
        <a href="https://github.com/jasonfeimster/ai-agent-arsenal" target="_blank" class="btn-brutal btn-outline" style="background: var(--deep-black);">Fork on GitHub</a>
      </div>
    </section>

  </div> <!-- /CONTAINER -->

  <!-- FOOTER -->
  <footer>
    <div class="footer-grid">
      <div>
        <div class="footer-brand">// AI_AGENT_ARSENAL</div>
        <p style="color: #8c8b88; margin-top: 1rem; line-height: 1.5; font-size: 0.95rem;">
          Created by Jason Feimster. A production-ready, tactical open-source armory designed for modern operators. Build lean, deploy fast, and run automated systems.
        </p>
      </div>
      <div>
        <div class="footer-col-title">Navigation</div>
        <ul class="footer-links">
          <li><a href="#tactical-terminal">Tactical Terminal</a></li>
          <li><a href="#lead-maximizer">Fintech Maximizer Gate</a></li>
          <li><a href="#directory">Weapons Matrix</a></li>
          <li><a href="#api-documentation">API Stencils</a></li>
        </ul>
      </div>
      <div>
        <div class="footer-col-title">Target Systems</div>
        <ul class="footer-links">
          <li><a href="https://github.com/jasonfeimster/ai-agent-arsenal" target="_blank">Open Source Repo</a></li>
          <li><a href="#">CustomGPT Portal</a></li>
          <li><a href="#">Gemini Labs</a></li>
          <li><a href="#">Operator Frameworks</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>AI AGENT ARSENAL IS OPEN-SOURCE UNDER MIT LICENSE. COPYRIGHT JASON FEIMSTER 2025.</span>
      <span>STATUS: OPERATIONAL [127.0.0.1]</span>
    </div>
  </footer>

  <!-- DYNAMIC DATA & VANILLA JS ENGINE -->
  <script>
    // System tool database payload
    const weaponsDatabase = [
      {
        id: "ecommerce-cash-flow",
        name: "Ecommerce Cash Flow Forecaster",
        platform: "Static App",
        category: "Cash Flow",
        tag: "Ecommerce Finance",
        status: "Live",
        description: "Processes your historic store revenue parameters, inventory order schedules, and payment gateway holdback configurations. Outputs a precise 90-day cash buffer map with zero database calls.",
        color: "var(--acid-green)",
        launchUrl: "#lead-maximizer",
        repoUrl: "https://github.com/jasonfeimster/ai-agent-arsenal",
        chatgpt: "READY",
        notion: "READY",
        supabase: "N/A"
      },
      {
        id: "get-my-funding-offer",
        name: "Get My Funding Offer",
        platform: "Vercel App",
        category: "Funding & Capital",
        tag: "Funding & Capital",
        status: "Live",
        description: "A fast lead-capture and pre-qualification agent tailored for alternative brokers. Users input basic top-line parameters to automatically map out dynamic term sheet limits.",
        color: "var(--magenta)",
        launchUrl: "#lead-maximizer",
        repoUrl: "https://github.com/jasonfeimster/ai-agent-arsenal",
        chatgpt: "READY",
        notion: "SYNC_OK",
        supabase: "READY"
      },
      {
        id: "funding-pathfinder",
        name: "Funding Pathfinder GPT",
        platform: "CustomGPT",
        category: "Funding & Capital",
        tag: "Business Credit",
        status: "Live",
        description: "A specialized custom agent with deep underwriting rules trained to match MCA, Term Loan, and Invoice Factoring guidelines against real corporate profiles.",
        color: "var(--cyan)",
        launchUrl: "#",
        repoUrl: "https://github.com/jasonfeimster/ai-agent-arsenal",
        chatgpt: "READY",
        notion: "SYNC_OK",
        supabase: "SECURED"
      },
      {
        id: "realtime-cash-flow",
        name: "Real-Time Cash Flow Analyzer",
        platform: "Gemini Gem",
        category: "Cash Flow",
        tag: "Cash Flow",
        status: "Prototype",
        description: "Harnesses massive context windows to rapidly search uploaded raw ledger exports for structural cash leaks and non-optimal vendor billing cycles.",
        color: "var(--magenta)",
        launchUrl: "#",
        repoUrl: "https://github.com/jasonfeimster/ai-agent-arsenal",
        chatgpt: "SYNCING",
        notion: "READY",
        supabase: "SECURED"
      },
      {
        id: "funding-goal-tracker",
        name: "Funding Goal Tracker",
        platform: "AI Studio App",
        category: "Funding & Capital",
        tag: "Ecommerce Finance",
        status: "Live",
        description: "Automated agent calculating milestone velocity targets to unlock SBA or private equity criteria. Keeps key operations tracking forward visually.",
        color: "var(--orange)",
        launchUrl: "#",
        repoUrl: "https://github.com/jasonfeimster/ai-agent-arsenal",
        chatgpt: "READY",
        notion: "OFFLINE",
        supabase: "READY"
      },
      {
        id: "mrr-to-money",
        name: "MRR to Money GPT",
        platform: "CustomGPT",
        category: "Founder Ops",
        tag: "Affiliate Growth",
        status: "Live",
        description: "Converts complex monthly recurring revenue parameters into clear asset-backed borrowing bases. Perfect for SaaS operators wanting non-dilutive solutions.",
        color: "var(--cyan)",
        launchUrl: "#",
        repoUrl: "https://github.com/jasonfeimster/ai-agent-arsenal",
        chatgpt: "READY",
        notion: "READY",
        supabase: "N/A"
      },
      {
        id: "vc-backup-plan",
        name: "VC Backup Plan GPT",
        platform: "CustomGPT",
        category: "Founder Ops",
        tag: "Founder Ops",
        status: "Prototype",
        description: "Generates quick stress-tested pivots for ventures facing term sheet stagnation. Maps cash reserves to clear survival runway vectors.",
        color: "var(--yellow)",
        launchUrl: "#",
        repoUrl: "https://github.com/jasonfeimster/ai-agent-arsenal",
        chatgpt: "READY",
        notion: "OFFLINE",
        supabase: "SECURED"
      },
      {
        id: "bizcredit-builder",
        name: "BizCredit Builder GPT",
        platform: "CustomGPT",
        category: "Business Credit",
        tag: "Business Credit",
        status: "Live",
        description: "Provides systematic step-by-step guidance for setting up non-PG corporate trade lines. Tracks your qualification readiness benchmarks.",
        color: "var(--blue)",
        launchUrl: "#",
        repoUrl: "https://github.com/jasonfeimster/ai-agent-arsenal",
        chatgpt: "READY",
        notion: "READY",
        supabase: "N/A"
      },
      {
        id: "gpt-stack-builder",
        name: "GPT Stack Builder",
        platform: "Prompt System",
        category: "Prompt Systems",
        tag: "Prompt Systems",
        status: "Live",
        description: "A detailed meta-prompt configuration matrix. Builds clean markdown system instructions designed for production and system consistency.",
        color: "var(--yellow)",
        launchUrl: "#",
        repoUrl: "https://github.com/jasonfeimster/ai-agent-arsenal",
        chatgpt: "READY",
        notion: "READY",
        supabase: "READY"
      },
      {
        id: "flash-ui-portfolio",
        name: "Flash UI Portfolio",
        platform: "Static App",
        category: "Founder Ops",
        tag: "Founder Ops",
        status: "Needs Update",
        description: "Rapid single-page portfolio layout for displaying custom-built agents. Extremely customizable for quick white-label agency launches.",
        color: "var(--red)",
        launchUrl: "#",
        repoUrl: "https://github.com/jasonfeimster/ai-agent-arsenal",
        chatgpt: "OFFLINE",
        notion: "READY",
        supabase: "OFFLINE"
      }
    ];

    // Connection Dependency Configuration Mapping
    const connectionStates = {
      chatgpt: true,
      notion: true,
      supabase: true
    };

    // Selectors
    const mainArmoryGrid = document.getElementById('mainArmoryGrid');
    const searchInput = document.getElementById('searchInput');
    const filterMatrix = document.getElementById('filterMatrix');
    const consoleScreen = document.getElementById('consoleScreen');
    const payloadCodeArea = document.getElementById('payloadCodeArea');
    const payloadTypeLabel = document.getElementById('payloadTypeLabel');

    // Stats Selectors
    const statLeadsCount = document.getElementById('statLeadsCount');
    const statCardToolsCount = document.getElementById('statCardToolsCount');

    let currentFilter = 'all';
    let searchQuery = '';
    let currentSelectedWorkflow = 'agent-test';
    let countLeads = 0;

    // Status Styling Helper
    function getStatusMark(status) {
      if (status === 'Live') return { color: 'var(--acid-green)', dot: '●' };
      if (status === 'Prototype') return { color: 'var(--magenta)', dot: '◆' };
      if (status === 'Needs Update') return { color: 'var(--red)', dot: '▲' };
      return { color: 'var(--yellow)', dot: '■' };
    }

    // Platform Badge Class Helper
    function getPlatformClass(platform) {
      switch(platform) {
        case 'CustomGPT': return 'badge-gpt';
        case 'Gemini Gem': return 'badge-gemini';
        case 'AI Studio App': return 'badge-studio';
        case 'Static App': return 'badge-static';
        case 'Prompt System': return 'badge-prompt';
        default: return 'badge-static';
      }
    }

    // Toggle service connections
    function toggleDependencyConnection(service) {
      connectionStates[service] = !connectionStates[service];
      
      // Update Core System Matrix Nodes visually
      if (service === 'chatgpt') {
        const card = document.getElementById('csCardGPT');
        const indicator = document.getElementById('pulseGPT');
        const stateLabel = document.getElementById('stateLabelGPT');
        const valueNode = document.getElementById('csValGPT');
        if (connectionStates.chatgpt) {
          card.classList.remove('offline');
          indicator.classList.add('active');
          stateLabel.textContent = "STATE: OPERATIONAL";
          valueNode.textContent = "99.9%";
          addConsoleLine("ChatGPT Core Connection Restored.", "CORE");
        } else {
          card.classList.add('offline');
          indicator.classList.remove('active');
          stateLabel.textContent = "STATE: DISCONNECTED";
          valueNode.textContent = "0.0%";
          addConsoleLine("WARNING: ChatGPT Core Connection Severed.", "CORE");
        }
      } else if (service === 'notion') {
        const card = document.getElementById('csCardNotion');
        const indicator = document.getElementById('pulseNotion');
        const stateLabel = document.getElementById('stateLabelNotion');
        const valueNode = document.getElementById('csValNotion');
        if (connectionStates.notion) {
          card.classList.remove('offline');
          indicator.classList.add('active');
          stateLabel.textContent = "STATE: SYNC_ESTABLISHED";
          valueNode.textContent = "READY";
          addConsoleLine("Notion CRM database connection online.", "CORE");
        } else {
          card.classList.add('offline');
          indicator.classList.remove('active');
          stateLabel.textContent = "STATE: OFFLINE";
          valueNode.textContent = "ERROR";
          addConsoleLine("WARNING: Notion CRM pipeline disconnected.", "CORE");
        }
      } else if (service === 'supabase') {
        const card = document.getElementById('csCardSupa');
        const indicator = document.getElementById('pulseSupa');
        const stateLabel = document.getElementById('stateLabelSupa');
        const valueNode = document.getElementById('csValSupa');
        if (connectionStates.supabase) {
          card.classList.remove('offline');
          indicator.classList.add('active');
          stateLabel.textContent = "STATE: GUARD_ENFORCED";
          valueNode.textContent = "SECURED";
          addConsoleLine("Supabase edge gateway fully secured.", "CORE");
        } else {
          card.classList.add('offline');
          indicator.classList.remove('active');
          stateLabel.textContent = "STATE: NO_GUARD";
          valueNode.textContent = "MUTED";
          addConsoleLine("WARNING: Supabase authentication guard bypass warning.", "CORE");
        }
      }

      // Update Systems Readiness Level indicator
      let activeServices = Object.values(connectionStates).filter(v => v).length;
      let readiness = Math.round((activeServices / 3) * 100);
      const readyLabel = document.getElementById('systemStatusLabel');
      readyLabel.textContent = `SYSTEMS_STABLE: ${readiness}%`;
      if(readiness === 100) {
        readyLabel.style.color = "var(--acid-green)";
      } else if (readiness >= 50) {
        readyLabel.style.color = "var(--yellow)";
      } else {
        readyLabel.style.color = "var(--red)";
      }

      renderArmory();
    }

    // Generate Weapon Card with Integrated Dynamic Command Stack Grid
    function generateCardHTML(tool) {
      const statusConfig = getStatusMark(tool.status);
      const platformClass = getPlatformClass(tool.platform);
      
      const gptStatus = !connectionStates.chatgpt ? 'OFFLINE' : (tool.chatgpt === 'READY' ? 'READY' : (tool.chatgpt === 'N/A' ? 'N/A' : tool.chatgpt));
      const notionStatus = !connectionStates.notion ? 'OFFLINE' : (tool.notion === 'READY' || tool.notion === 'SYNC_OK' ? tool.notion : (tool.notion === 'N/A' ? 'N/A' : tool.notion));
      const supabaseStatus = !connectionStates.supabase ? 'OFFLINE' : (tool.supabase === 'READY' || tool.supabase === 'SECURED' ? tool.supabase : (tool.supabase === 'N/A' ? 'N/A' : tool.supabase));

      const gptClass = (gptStatus === 'OFFLINE' || gptStatus === 'SYNCING') ? 'offline' : '';
      const notionClass = (notionStatus === 'OFFLINE') ? 'offline' : '';
      const supabaseClass = (supabaseStatus === 'OFFLINE') ? 'offline' : '';

      // Check for absolute critical dependencies
      let isDepOffline = false;
      if (tool.chatgpt !== 'N/A' && !connectionStates.chatgpt) isDepOffline = true;
      if (tool.notion !== 'N/A' && !connectionStates.notion) isDepOffline = true;
      if (tool.supabase !== 'N/A' && !connectionStates.supabase) isDepOffline = true;

      return `
        <div class="weapon-card ${isDepOffline ? 'dep-offline' : ''}" style="--card-accent: ${tool.color};">
          <div class="card-meta-top">
            <span class="platform-badge ${platformClass}">${tool.platform.toUpperCase()}</span>
            <span class="status-badge" style="color: ${statusConfig.color};">
              <span class="status-dot" style="background: ${statusConfig.color};"></span>
              ${tool.status}
            </span>
          </div>
          
          <div class="card-body">
            <div class="card-cat">${tool.category}</div>
            <h3 class="card-title">${tool.name}</h3>
            <p class="card-desc">${tool.description}</p>
          </div>

          <!-- Interactive Command Stack Grid inside Weapon Cards -->
          <div class="command-stack">
            <div class="command-stack-title mono">CONNECTIONS STATUS MATRIX</div>
            <div class="stack-badges-grid">
              <div class="stack-badge ${gptClass}">GPT: ${gptStatus}</div>
              <div class="stack-badge ${notionClass}">NOTION: ${notionStatus}</div>
              <div class="stack-badge ${supabaseClass}">SUPABASE: ${supabaseStatus}</div>
            </div>
          </div>

          <div class="card-actions">
            <a href="${tool.launchUrl}" class="btn-card btn-card-launch" style="--card-accent: ${tool.color};">Launch Weapon</a>
            <a href="${tool.repoUrl}" target="_blank" class="btn-card btn-card-secondary">Inspect Repo</a>
          </div>
        </div>
      `;
    }

    // Render Database Directory Grid
    function renderArmory() {
      mainArmoryGrid.innerHTML = '';
      
      const filteredTools = weaponsDatabase.filter(tool => {
        const matchesFilter = (currentFilter === 'all') || 
                              (tool.platform.toLowerCase() === currentFilter.toLowerCase()) ||
                              (tool.category.toLowerCase() === currentFilter.toLowerCase()) ||
                              (tool.tag.toLowerCase() === currentFilter.toLowerCase());

        const matchesSearch = tool.name.toLowerCase().includes(searchQuery) ||
                              tool.description.toLowerCase().includes(searchQuery) ||
                              tool.platform.toLowerCase().includes(searchQuery) ||
                              tool.category.toLowerCase().includes(searchQuery);

        return matchesFilter && matchesSearch;
      });

      // Update Filter Active state UI counts
      const filterChips = document.querySelectorAll('.filter-chip');
      filterChips.forEach(chip => {
        const chipFilter = chip.getAttribute('data-filter');
        if (chipFilter === currentFilter) {
          chip.classList.add('active');
        } else {
          chip.classList.remove('active');
        }
      });

      // Update dynamic tool count inside stats
      statCardToolsCount.textContent = weaponsDatabase.length;

      if (filteredTools.length === 0) {
        mainArmoryGrid.innerHTML = `
          <div class="empty-state">
            <div class="empty-title">⚠️ SYSTEM EXCEPTION: NO TARGET ENGINES MATCHING QUERY</div>
            <p class="empty-desc">Adjust your parameters or reset the database filter to active state.</p>
          </div>
        `;
        return;
      }

      filteredTools.forEach(tool => {
        mainArmoryGrid.innerHTML += generateCardHTML(tool);
      });
    }

    // TACTICAL TERMINAL / WORKFLOW SELECTION LOGIC
    const workflowPayloads = {
      'agent-test': {
        action: "trigger-agent-test",
        endpoint: "/api/v1/trigger-agent-test",
        payload: {
          test_agent_id: "gemini_pro_finance_01",
          prompt_override: "Analyze runway logic",
          timestamp: "2025-10-24T12:00:00Z",
          api_key: "YOUR_N8N_KEY"
        }
      },
      'lead-sync': {
        action: "tally-lead-sync",
        endpoint: "/api/v1/tally-lead-sync",
        payload: {
          source: "tally_form_embed",
          qualification_score: "pending",
          operator_email: "awaiting_input@domain.com",
          notion_crm_connected: true,
          wix_marketing_synced: true
        }
      },
      'notion-archive': {
        action: "notion-auto-archive",
        endpoint: "/api/v1/notion-ingest-pipeline",
        payload: {
          target_master_database: "Notion_Master_Agents_v4",
          mapping_fields: ["id", "name", "platform", "status"],
          auto_publish_frontend: true,
          active_cron_schedule: "0 */1 * * *"
        }
      },
      'supabase-guard': {
        action: "supabase-edge-guard",
        endpoint: "/api/v1/stripe-supabase-auth",
        payload: {
          product_id: "prod_gemini_pro_09",
          supabase_user_token: "YOUR_JWT_TOKEN",
          stripe_client_secret: "sk_live_stripe_keys",
          licensing_active: true
        }
      }
    };

    function selectWorkflow(workflowKey) {
      currentSelectedWorkflow = workflowKey;
      
      // Update Tab Button States
      const buttons = document.querySelectorAll('.selector-btn');
      buttons.forEach(btn => {
        if(btn.textContent.toLowerCase().includes(workflowKey.replace('-', ''))) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      });

      // Show/Hide parameters editor based on workflow
      const inputsArea = document.querySelector('.terminal-controls-subgrid');
      if (workflowKey === 'agent-test') {
        inputsArea.style.display = 'grid';
      } else {
        inputsArea.style.display = 'none';
      }

      // Update Labels & Text area
      payloadTypeLabel.textContent = `PAYLOAD SCHEMA: ${workflowKey.toUpperCase()}`;
      updateLivePayloadFromInputs();

      addConsoleLine(`SWITCHED INTERACTIVE TARGET TERMINAL TO: [${workflowKey.toUpperCase()}]`);
    }

    // Grab inputs dynamically to populate the JSON payload
    function updateLivePayloadFromInputs() {
      const payloadBase = workflowPayloads[currentSelectedWorkflow];
      
      if (currentSelectedWorkflow === 'agent-test') {
        const agentId = document.getElementById('termAgentId').value;
        const promptText = document.getElementById('termPrompt').value;
        payloadBase.payload.test_agent_id = agentId;
        payloadBase.payload.prompt_override = promptText;
      }

      payloadCodeArea.textContent = JSON.stringify(payloadBase, null, 2);
    }

    function addConsoleLine(text, customPrefix = '>') {
      const line = document.createElement('div');
      line.className = 'console-line';
      line.innerHTML = `<span class="console-prefix">${customPrefix}</span> ${text}`;
      consoleScreen.appendChild(line);
      consoleScreen.scrollTop = consoleScreen.scrollHeight;

      if (consoleScreen.children.length > 30) {
        consoleScreen.removeChild(consoleScreen.firstChild);
      }
    }

    // Trigger Mock Webhook call (hitting n8n routing triggers)
    function triggerWebhookMock() {
      addConsoleLine("DISPATCHING POST HTTP REQUEST TO n8n ENDPOINT...", "API");
      const endpoint = workflowPayloads[currentSelectedWorkflow].endpoint;
      
      // Flash Active status card pulses on trigger
      const statusMatrix = ['csCardGPT', 'csCardNotion', 'csCardSupa'];
      statusMatrix.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.border = '3px solid var(--magenta)';
      });

      setTimeout(() => {
        addConsoleLine(`STATUS CODE: 200 OK // ENDPOINT: ${endpoint}`, "API");
        
        // Return active state borders
        statusMatrix.forEach(id => {
          const el = document.getElementById(id);
          if (el) el.style.border = '3px solid var(--off-white)';
        });

        if(currentSelectedWorkflow === 'agent-test') {
          addConsoleLine(`GEMINI METRICS RETURNED: [Temp: 0.7, OutTokens: 541, Latency: 120ms]`);
        } else if (currentSelectedWorkflow === 'lead-sync') {
          addConsoleLine(`CRM EXECUTIONS: Lead routed successfully to Wix and Notion databases.`);
        } else if (currentSelectedWorkflow === 'notion-archive') {
          addConsoleLine(`SYNC ACTION: Processed new tools directly from Master Notion DB.`);
        } else {
          addConsoleLine(`PIPELINE TRIGGER: Supabase edge guard validation processed successfully.`);
        }
      }, 1200);
    }

    function copyPayload() {
      const code = payloadCodeArea.textContent;
      navigator.clipboard.writeText(code).then(() => {
        addConsoleLine("CLIPBOARD BUFFER SUCCESS: JSON schema copied.");
      }).catch(err => {
        addConsoleLine("CLIPBOARD EXCEPTION: Enable browser clipboard permissions.");
      });
    }

    // HIGH-CONTRAST TALLY LEAD MAXIMIZER ENGINE
    function handleTallyLeadSync(e) {
      e.preventDefault();
      const name = document.getElementById('leadName').value;
      const email = document.getElementById('leadEmail').value;
      
      addConsoleLine(`TALLY SUBMISSION CAPTURED FROM FRONTEND OVERLAY`, "TALLY");
      addConsoleLine(`DISPATCHING POST /api/v1/tally-lead-sync [Wix Marketing Routing]`, "TALLY");

      // Update Tally Sync Card status to signify activity
      const notionCardVal = document.getElementById('csValNotion');
      const prevNotionVal = notionCardVal.textContent;
      notionCardVal.textContent = 'SYNCING_LEAD';

      setTimeout(() => {
        // Increment Leads in UI Stat Row
        countLeads += 1;
        statLeadsCount.textContent = countLeads;

        // Unlock calc controls
        document.getElementById('calcRevenue').removeAttribute('disabled');
        document.getElementById('calcDebt').removeAttribute('disabled');
        document.getElementById('calcMonths').removeAttribute('disabled');

        // Hide Locker message and enable calculator calculations
        const resultBox = document.getElementById('calcLockerMessage');
        resultBox.classList.add('unlocked');
        resultBox.innerHTML = `
          <span class="mono" style="font-size: 0.85rem; color: var(--acid-green); display: block; margin-bottom: 0.5rem;">[ SYSTEM ENGINE UNLOCKED ]</span>
          <p style="font-size: 0.8rem; color:#aaa;">Metrics dynamically linked with Wix Marketing Channels & Notion CRM.</p>
        `;

        // Run calculations
        calculateRealtimeRunway();

        // Toggle Gate views
        document.getElementById('tallyLeadGate').style.display = "none";
        document.getElementById('gateUnlockedPane').style.display = "flex";

        addConsoleLine(`WIX CRM NOTIFICATION DELIVERED: ${email} logged successfully.`);
        addConsoleLine(`ChatGPT EVALUATION COMPLETED: Qualified parameters for [${name}].`);
        
        notionCardVal.textContent = prevNotionVal;
      }, 1500);
    }

    // Dynamic Real-time Calculations inside the unlocked calculator
    function calculateRealtimeRunway() {
      const revenue = parseFloat(document.getElementById('calcRevenue').value) || 0;
      const debt = parseFloat(document.getElementById('calcDebt').value) || 0;
      const months = parseFloat(document.getElementById('calcMonths').value) || 0;

      // Update Slider value labels
      document.getElementById('valLabelRevenue').textContent = `$${revenue.toLocaleString()}`;
      document.getElementById('valLabelDebt').textContent = `$${debt.toLocaleString()}`;
      document.getElementById('valLabelMonths').textContent = `${months} Months`;

      // Perform calculations
      const borrowBase = (revenue * 1.5) - debt;
      const debtRatio = ((debt / (revenue || 1)) * 100).toFixed(1);
      const qualification = (borrowBase > 100000 && months >= 24) ? "HIGH PASS" : "REQUIRES SPONSOR";

      document.getElementById('outBorrowBase').textContent = `$${Math.max(0, borrowBase).toLocaleString()}`;
      document.getElementById('outDebtRatio').textContent = `${debtRatio}%`;
      
      const qualNode = document.getElementById('outQual');
      qualNode.textContent = qualification;
      if(qualification === "HIGH PASS") {
        qualNode.style.color = "var(--acid-green)";
      } else {
        qualNode.style.color = "var(--yellow)";
      }
    }

    // AUTO-ARCHIVE INGESTION PIPELINE TRIGGER (Notion to Badges)
    function triggerNotionSync() {
      addConsoleLine("QUERYING MASTER NOTION DATABASE FOR RECENT AI TOOLS...", "NOTION");
      
      setTimeout(() => {
        const mockNewAgent = {
          id: "notion-automated-agent",
          name: "Notion Directory Auto-Agent",
          platform: "CustomGPT",
          category: "Founder Ops",
          tag: "Founder Ops",
          status: "Live",
          description: "An automated helper pulling metrics in real-time straight out of production pipelines via Webhook connections.",
          color: "var(--acid-green)",
          launchUrl: "#",
          repoUrl: "https://github.com/jasonfeimster/ai-agent-arsenal",
          chatgpt: "READY",
          notion: "READY",
          supabase: "N/A"
        };

        // Inject into dynamic DB
        weaponsDatabase.unshift(mockNewAgent);
        renderArmory();

        addConsoleLine("SUCCESS: Found 1 new tool inside database. Formatted and injected into weapons directory.", "NOTION");
      }, 1500);
    }

    // STRIPE CHECKOUT SIMULATOR LOGIC
    function triggerStripeCheckoutSimulator() {
      const consoleNode = document.getElementById('apiGuardConsole');
      const supabaseCardVal = document.getElementById('csValSupa');
      const prevSupaVal = supabaseCardVal.textContent;
      
      consoleNode.innerHTML = `INITIATING STRIPE SECURE SESSION...<br>Awaiting Callback Event...`;
      supabaseCardVal.textContent = 'CHECKOUT';

      setTimeout(() => {
        consoleNode.innerHTML += `<br><span style="color:var(--acid-green);">EVENT_SUCCESS: Stripe Charge Completed ($49.00)</span>`;
        consoleNode.innerHTML += `<br>DISPATCHING VERIFICATION TO SUPABASE EDGE FUNCTIONS...`;
        
        setTimeout(() => {
          const generatedToken = "jwt_bearer_token_" + Math.random().toString(36).substring(7);
          consoleNode.innerHTML += `<br><span style="color:var(--cyan);">ACCESS TOKEN GRANTED: ${generatedToken}</span>`;
          addConsoleLine(`API ACCESS GRANTED FOR PREMIUM GEMINI GEMS via Supabase Guard.`);
          
          supabaseCardVal.textContent = prevSupaVal;
        }, 1200);

      }, 1200);
    }

    // API STENCIL DISPLAY DOCUMENTATION
    const apiStencils = {
      'trigger-agent-test': `// Webhook endpoint hitting an n8n pipeline testing Gemini metrics
fetch('https://your-n8n-instance.host/api/v1/trigger-agent-test', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer YOUR_SECURE_N8N_TOKEN'
  },
  body: JSON.stringify({
    test_agent_id: "gemini_pro_finance_01",
    prompt_override: "Analyze runway logic",
    timestamp: new Date().toISOString()
  })
})
.then(response => response.json())
.then(data => {
  console.log("Gemini Execution Output:", data.metrics);
  // Expected response: { status: "success", metrics: { latency: "120ms", tokens: 541 } }
});`,

      'tally-lead-sync': `// Syncs financial calculator submissions from Tally straight to Wix & Notion
app.post('/api/v1/tally-lead-sync', async (req, res) => {
  const { lead_email, calc_inputs } = req.body;
  
  try {
    // 1. Process qualification metrics via ChatGPT evaluation
    const score = await qualifyLeadWithChatGPT(calc_inputs);
    
    // 2. Map directly to Wix CRM & marketing funnels
    await syncToWixMarketing(lead_email, score);
    
    // 3. Document entry inside the Master Notion Database CRM
    await updateNotionCRM(lead_email, calc_inputs, score);
    
    res.status(200).json({ status: 'Success', qualified_tier: score });
  } catch (error) {
    res.status(500).json({ error: 'Sync failed completely' });
  }
});`,

      'notion-pipeline': `// Automates directory population by pulling logged tools inside Master Notion DB
async function ingestNotionDirectory() {
  const notionUrl = 'https://api.notion.com/v1/databases/YOUR_MASTER_DATABASE_ID/query';
  
  const response = await axios.post(notionUrl, {}, {
    headers: { 'Authorization': \`Bearer \${process.env.NOTION_INTEGRATION_TOKEN}\` }
  });
  
  const results = response.data.results.map(page => ({
    name: page.properties.Name.title[0].text.content,
    platform: page.properties.Platform.select.name,
    category: page.properties.Category.select.name,
    description: page.properties.Description.rich_text[0].plain_text
  }));
  
  // Directly pushes mapped variables straight into Webhook UI badge-cards
  return formatBadgeCards(results);
}`,

      'stripe-guard': `// Stripe-Gated Supabase Edge Function API access guard
import { createClient } from '@supabase/supabase-js'

export default async function handleRequest(req) {
  const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
  const { stripe_session_id, user_email } = await req.json();

  // Verify direct billing records from Stripe Gateway
  const hasPaid = await verifyStripePurchase(stripe_session_id, user_email);

  if (!hasPaid) {
    return new Response(JSON.stringify({ error: "Access Denied: Payment Required" }), { status: 402 });
  }

  // Provision unique secure access token for premium prompt/Gemini systems
  const token = generateJWT(user_email);
  return new Response(JSON.stringify({ access_token: token }));
}`
    };

    function switchStencil(stencilKey) {
      const tabs = document.querySelectorAll('.code-tab');
      tabs.forEach(tab => {
        if(tab.textContent.toLowerCase().includes(stencilKey.replace('-', ''))) {
          tab.classList.add('active');
        } else {
          tab.classList.remove('active');
        }
      });

      document.getElementById('stencilCodeArea').textContent = apiStencils[stencilKey];
    }

    // Search and Filtering Inputs
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase();
      if (searchQuery.length > 0) {
        addConsoleLine(`SEARCH FILTER APPLIED: "${searchQuery}"`, "FILTER");
      }
      renderArmory();
    });

    filterMatrix.addEventListener('click', (e) => {
      const target = e.target.closest('.filter-chip');
      if (!target) return;
      
      currentFilter = target.getAttribute('data-filter');
      addConsoleLine(`FILTER SWITCHED TO: [${currentFilter.toUpperCase()}]`, "FILTER");
      renderArmory();
    });

    // On Load Initializers
    window.addEventListener('DOMContentLoaded', () => {
      renderArmory();
      switchStencil('trigger-agent-test');
    });
  </script>
</body>
</html>
```