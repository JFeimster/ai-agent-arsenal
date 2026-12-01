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
    <!-- Google Fonts for High-Impact Brutalism -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Space+Grotesk:wght@400;700;900&display=swap" rel="stylesheet">
    
    <style>
        :root {
            --base-black: #050505;
            --carbon-black: #0A0B0F;
            --graphite: #171821;
            --off-white: #F4F1E8;
            
            /* Accents */
            --cyan: #00E5FF;
            --green: #B6FF00;
            --magenta: #FF2BD6;
            --orange: #FF7A00;
            --yellow: #FFE600;
            --red: #FF1744;
            --blue: #245BFF;
            
            --font-sans: 'Space Grotesk', -apple-system, sans-serif;
            --font-mono: 'Share Tech Mono', monospace;
            --border-width: 3px;
        }

        /* Reset & Base Styling */
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
            selection-background-color: var(--green);
            selection-color: var(--base-black);
        }
        
        ::-moz-selection { background: var(--green); color: var(--base-black); }
        ::selection { background: var(--green); color: var(--base-black); }

        body {
            background-color: var(--base-black);
            color: var(--off-white);
            font-family: var(--font-sans);
            overflow-x: hidden;
            line-height: 1.4;
            background-image: 
                linear-gradient(rgba(23, 24, 33, 0.4) 1px, transparent 1px),
                linear-gradient(90deg, rgba(23, 24, 33, 0.4) 1px, transparent 1px);
            background-size: 40px 40px;
            background-position: center top;
        }

        /* Scanline Cyber Effect Overlay */
        body::before {
            content: " ";
            display: block;
            position: fixed;
            top: 0; left: 0; bottom: 0; right: 0;
            background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.03), rgba(0, 255, 0, 0.01), rgba(0, 0, 255, 0.03));
            z-index: 99999;
            background-size: 100% 4px, 6px 100%;
            pointer-events: none;
        }

        /* Typography Utilities */
        h1, h2, h3, h4, h5, h6 {
            font-weight: 900;
            text-transform: uppercase;
            letter-spacing: -0.03em;
        }

        .mono-text {
            font-family: var(--font-mono);
            text-transform: uppercase;
            letter-spacing: 0.05em;
        }

        /* Layout Elements */
        header {
            position: -webkit-sticky;
            position: sticky;
            top: 0;
            z-index: 1000;
            background-color: var(--carbon-black);
            border-bottom: var(--border-width) solid var(--off-white);
        }

        .nav-container {
            max-width: 1400px;
            margin: 0 auto;
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1rem 2rem;
        }

        .logo-wrap {
            display: flex;
            align-items: center;
            gap: 10px;
            text-decoration: none;
            color: var(--off-white);
        }

        .logo-box {
            background-color: var(--green);
            color: var(--base-black);
            font-family: var(--font-mono);
            font-weight: 900;
            padding: 0.3rem 0.6rem;
            border: var(--border-width) solid var(--base-black);
            box-shadow: 3px 3px 0 var(--off-white);
            transform: rotate(-2deg);
        }

        .logo-text {
            font-size: 1.5rem;
            font-weight: 900;
            letter-spacing: -0.05em;
        }

        .system-status {
            display: flex;
            align-items: center;
            gap: 1.5rem;
        }

        .status-pill {
            display: flex;
            align-items: center;
            gap: 8px;
            border: 2px solid var(--graphite);
            padding: 4px 12px;
            background: rgba(23, 24, 33, 0.8);
            font-size: 0.8rem;
        }

        .status-dot {
            width: 8px;
            height: 8px;
            background-color: var(--green);
            border-radius: 50%;
            box-shadow: 0 0 8px var(--green);
            animation: pulse 1.5s infinite;
        }

        @keyframes pulse {
            0% { opacity: 0.4; }
            50% { opacity: 1; }
            100% { opacity: 0.4; }
        }

        .nav-links {
            display: flex;
            gap: 1rem;
        }

        .btn-brutal {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            background-color: var(--off-white);
            color: var(--base-black);
            border: var(--border-width) solid var(--base-black);
            padding: 0.6rem 1.2rem;
            font-weight: 700;
            text-decoration: none;
            text-transform: uppercase;
            font-size: 0.9rem;
            box-shadow: 4px 4px 0 var(--orange);
            transition: all 0.15s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            cursor: pointer;
            font-family: var(--font-sans);
        }

        .btn-brutal:hover {
            transform: translate(-2px, -2px);
            box-shadow: 6px 6px 0 var(--cyan);
        }

        .btn-brutal:active {
            transform: translate(2px, 2px);
            box-shadow: 2px 2px 0 var(--magenta);
        }

        .btn-secondary {
            background-color: transparent;
            color: var(--off-white);
            border-color: var(--off-white);
            box-shadow: 4px 4px 0 var(--graphite);
        }

        .btn-secondary:hover {
            background-color: rgba(244, 241, 232, 0.05);
            box-shadow: 6px 6px 0 var(--magenta);
        }

        /* Hero Layout */
        .hero {
            max-width: 1400px;
            margin: 0 auto;
            padding: 4rem 2rem;
            display: grid;
            grid-template-columns: 1.2fr 0.8fr;
            gap: 3rem;
            border-bottom: var(--border-width) solid var(--off-white);
        }

        @media (max-width: 1024px) {
            .hero {
                grid-template-columns: 1fr;
            }
        }

        .hero-info {
            display: flex;
            flex-direction: column;
            justify-content: center;
        }

        .hero-eyebrow {
            color: var(--cyan);
            font-size: 1.1rem;
            margin-bottom: 1rem;
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .hero-eyebrow::before {
            content: "";
            width: 15px;
            height: 15px;
            background-color: var(--cyan);
            clip-path: polygon(0 0, 100% 50%, 0 100%, 25% 50%);
        }

        .hero-title {
            font-size: clamp(3.5rem, 8vw, 6rem);
            line-height: 0.85;
            margin-bottom: 2rem;
            font-weight: 900;
            letter-spacing: -0.04em;
        }

        .hero-title span.outline {
            color: transparent;
            -webkit-text-stroke: 2px var(--off-white);
        }

        .hero-title span.accent-green {
            color: var(--green);
            display: block;
        }

        .hero-sub {
            font-size: 1.35rem;
            font-weight: 700;
            color: var(--off-white);
            margin-bottom: 1.5rem;
            border-left: 5px solid var(--magenta);
            padding-left: 1.5rem;
        }

        .hero-desc {
            font-size: 1.05rem;
            color: rgba(244, 241, 232, 0.75);
            margin-bottom: 2.5rem;
            max-width: 600px;
        }

        .hero-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 1.5rem;
            margin-bottom: 3.5rem;
        }

        /* Stats Grid */
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
            gap: 1rem;
            border: var(--border-width) solid var(--off-white);
            background: var(--graphite);
            padding: 1.5rem;
            box-shadow: 6px 6px 0 var(--magenta);
        }

        .stat-card {
            display: flex;
            flex-direction: column;
        }

        .stat-val {
            font-size: 2.5rem;
            font-weight: 900;
            color: var(--green);
            line-height: 1;
            font-family: var(--font-mono);
        }

        .stat-label {
            font-size: 0.8rem;
            color: rgba(244, 241, 232, 0.6);
            text-transform: uppercase;
            font-weight: bold;
            margin-top: 5px;
        }

        /* Right Hand Cyber Panel */
        .cyber-locker {
            border: var(--border-width) solid var(--off-white);
            background: var(--carbon-black);
            padding: 1.5rem;
            box-shadow: 10px 10px 0 var(--cyan);
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
            position: relative;
            overflow: hidden;
        }

        .cyber-locker::before {
            content: "ARMORY MODULE v0.9";
            position: absolute;
            top: 5px;
            right: 8px;
            font-family: var(--font-mono);
            font-size: 0.65rem;
            color: rgba(0, 229, 255, 0.3);
        }

        .locker-header {
            border-bottom: 2px dashed var(--graphite);
            padding-bottom: 1rem;
        }

        .terminal-box {
            background-color: rgba(5, 5, 5, 0.9);
            border: 1px solid var(--cyan);
            padding: 1rem;
            font-family: var(--font-mono);
            font-size: 0.85rem;
            color: var(--cyan);
            min-height: 200px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }

        .terminal-feed {
            overflow-y: auto;
            max-height: 160px;
            display: flex;
            flex-direction: column;
            gap: 5px;
        }

        .terminal-line {
            line-height: 1.3;
        }

        .terminal-line.output {
            color: var(--green);
        }

        .terminal-prompt {
            border-top: 1px solid rgba(0, 229, 255, 0.2);
            padding-top: 5px;
            margin-top: 10px;
            display: flex;
            align-items: center;
            gap: 5px;
        }

        .cursor {
            width: 8px;
            height: 15px;
            background-color: var(--cyan);
            display: inline-block;
            animation: blink 0.8s infinite;
        }

        @keyframes blink {
            50% { opacity: 0; }
        }

        .tactical-list {
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
        }

        .tactical-item {
            background: var(--graphite);
            border: 2px solid var(--graphite);
            padding: 0.75rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .tactical-item:hover {
            border-color: var(--green);
        }

        .tactical-meta {
            display: flex;
            flex-direction: column;
        }

        .tactical-title {
            font-weight: bold;
            font-size: 0.95rem;
        }

        .tactical-platform {
            font-size: 0.75rem;
            font-family: var(--font-mono);
            color: var(--magenta);
        }

        /* Badge Matrix Components */
        .p-badge {
            font-family: var(--font-mono);
            font-size: 0.7rem;
            padding: 2px 8px;
            font-weight: bold;
            text-transform: uppercase;
            border: 1px solid currentColor;
            display: inline-flex;
            align-items: center;
            gap: 4px;
        }

        .p-customgpt { color: var(--blue); }
        .p-gemini { color: var(--magenta); }
        .p-studio { color: var(--yellow); }
        .p-static { color: var(--cyan); }
        .p-vercel { color: var(--off-white); }
        .p-prompt { color: var(--green); }

        .s-badge {
            font-family: var(--font-mono);
            font-size: 0.7rem;
            padding: 2px 8px;
            border-radius: 0;
            background-color: rgba(255, 255, 255, 0.1);
            color: var(--off-white);
            font-weight: bold;
        }

        .s-live { background-color: rgba(182, 255, 0, 0.15); color: var(--green); border: 1px solid var(--green); }
        .s-prototype { background-color: rgba(255, 43, 214, 0.15); color: var(--magenta); border: 1px solid var(--magenta); }
        .s-needsupdate { background-color: rgba(255, 23, 68, 0.15); color: var(--red); border: 1px solid var(--red); }

        /* Featured Weapons Section */
        .section-container {
            max-width: 1400px;
            margin: 0 auto;
            padding: 6rem 2rem;
            border-bottom: var(--border-width) solid var(--off-white);
        }

        .section-header {
            margin-bottom: 4rem;
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            gap: 2rem;
            flex-wrap: wrap;
        }

        .section-title-wrap {
            max-width: 700px;
        }

        .section-pretitle {
            color: var(--magenta);
            font-weight: bold;
            margin-bottom: 0.5rem;
        }

        .section-title {
            font-size: clamp(2.5rem, 5vw, 4rem);
            line-height: 0.9;
        }

        .section-subtitle {
            margin-top: 1rem;
            font-size: 1.15rem;
            color: rgba(244, 241, 232, 0.7);
        }

        /* Tool Grid & Trading Cards */
        .weapon-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
            gap: 2rem;
        }

        @media (max-width: 480px) {
            .weapon-grid {
                grid-template-columns: 1fr;
            }
        }

        .weapon-card {
            background-color: var(--carbon-black);
            border: var(--border-width) solid var(--off-white);
            padding: 2rem;
            position: relative;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            transition: all 0.2s cubic-bezier(0.165, 0.84, 0.44, 1);
            box-shadow: 6px 6px 0 var(--graphite);
        }

        /* Custom Hover Offset shadows based on platforms/colors */
        .weapon-card:hover {
            transform: translate(-4px, -4px);
            box-shadow: 10px 10px 0 var(--accent-card, var(--cyan));
        }

        .card-top {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.5rem;
        }

        .card-meta-wrap {
            display: flex;
            gap: 8px;
            flex-wrap: wrap;
        }

        .card-title {
            font-size: 1.8rem;
            line-height: 1.1;
            margin-bottom: 1rem;
            word-wrap: break-word;
        }

        .card-desc {
            color: rgba(244, 241, 232, 0.75);
            font-size: 0.95rem;
            margin-bottom: 2rem;
            flex-grow: 1;
        }

        .card-footer {
            border-top: 1px solid var(--graphite);
            padding-top: 1.5rem;
            display: flex;
            gap: 10px;
            flex-wrap: wrap;
        }

        .card-btn {
            font-size: 0.8rem;
            padding: 0.4rem 0.8rem;
            text-decoration: none;
            text-transform: uppercase;
            font-weight: bold;
            border: 2px solid var(--off-white);
            color: var(--off-white);
            background: transparent;
            font-family: var(--font-mono);
            transition: all 0.15s;
        }

        .card-btn:hover {
            background-color: var(--off-white);
            color: var(--base-black);
        }

        .card-btn.primary-action {
            background-color: var(--off-white);
            color: var(--base-black);
        }

        .card-btn.primary-action:hover {
            background-color: var(--orange);
            color: var(--base-black);
            border-color: var(--orange);
        }

        /* Filter & Search Bar Terminal */
        .terminal-search-wrap {
            background-color: var(--graphite);
            border: var(--border-width) solid var(--off-white);
            padding: 2rem;
            margin-bottom: 3rem;
            box-shadow: 8px 8px 0 var(--orange);
        }

        .terminal-search-header {
            display: flex;
            align-items: center;
            gap: 10px;
            font-family: var(--font-mono);
            color: var(--yellow);
            margin-bottom: 1.5rem;
            font-size: 0.9rem;
        }

        .terminal-search-header::before {
            content: "";
            width: 10px;
            height: 10px;
            border-radius: 50%;
            background-color: var(--yellow);
        }

        .input-terminal-container {
            position: relative;
            display: flex;
            align-items: center;
            border-bottom: 3px solid var(--off-white);
            padding-bottom: 8px;
            margin-bottom: 2rem;
        }

        .input-prefix {
            font-family: var(--font-mono);
            color: var(--green);
            font-size: 1.5rem;
            font-weight: bold;
            margin-right: 15px;
            user-select: none;
        }

        .terminal-search-input {
            width: 100%;
            background: transparent;
            border: none;
            outline: none;
            color: var(--off-white);
            font-family: var(--font-sans);
            font-weight: bold;
            font-size: 1.4rem;
        }

        .terminal-search-input::placeholder {
            color: rgba(244, 241, 232, 0.3);
        }

        /* Brutalist Tabs / Filter Pills */
        .filter-tabs-wrap {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
        }

        .filter-btn {
            background-color: var(--carbon-black);
            color: var(--off-white);
            border: 2px solid var(--off-white);
            padding: 0.5rem 1rem;
            font-family: var(--font-mono);
            font-size: 0.85rem;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.15s;
        }

        .filter-btn:hover {
            background-color: var(--off-white);
            color: var(--base-black);
        }

        .filter-btn.active {
            background-color: var(--green);
            color: var(--base-black);
            border-color: var(--green);
            box-shadow: 3px 3px 0 var(--magenta);
        }

        /* Platforms Breakdown Grid */
        .matrix-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 2rem;
        }

        .matrix-card {
            border: var(--border-width) solid var(--off-white);
            background: linear-gradient(135deg, var(--carbon-black) 0%, var(--graphite) 100%);
            padding: 2rem;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            position: relative;
            overflow: hidden;
        }

        .matrix-card::before {
            content: "SYSTEM MODULE //";
            position: absolute;
            top: 10px;
            left: 10px;
            font-family: var(--font-mono);
            font-size: 0.65rem;
            color: rgba(244, 241, 232, 0.15);
        }

        .matrix-icon-block {
            font-size: 2.5rem;
            margin-bottom: 1.5rem;
            font-family: var(--font-mono);
        }

        .matrix-title {
            font-size: 1.5rem;
            margin-bottom: 1rem;
        }

        .matrix-desc {
            font-size: 0.95rem;
            color: rgba(244, 241, 232, 0.7);
        }

        /* Use Cases Section styling */
        .usecase-layout {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
            gap: 2rem;
        }

        .usecase-card {
            border-left: 6px solid var(--accent-border, var(--orange));
            background: var(--carbon-black);
            padding: 1.5rem 2rem;
            border-top: 1px solid var(--graphite);
            border-bottom: 1px solid var(--graphite);
            border-right: 1px solid var(--graphite);
        }

        .usecase-num {
            font-family: var(--font-mono);
            color: var(--accent-border, var(--orange));
            font-size: 1.2rem;
            font-weight: bold;
            margin-bottom: 0.5rem;
            display: block;
        }

        .usecase-heading {
            font-size: 1.35rem;
            margin-bottom: 0.75rem;
        }

        .usecase-desc {
            color: rgba(244, 241, 232, 0.7);
            font-size: 0.95rem;
        }

        /* Operating Principles / Commandment Blocks */
        .manifesto-box {
            display: grid;
            grid-template-columns: 1fr;
            gap: 1.5rem;
        }

        .manifesto-card {
            background-color: var(--carbon-black);
            border: var(--border-width) solid var(--off-white);
            padding: 2rem;
            display: grid;
            grid-template-columns: 80px 1fr;
            align-items: center;
            gap: 2rem;
            box-shadow: 5px 5px 0 var(--graphite);
        }

        @media (max-width: 600px) {
            .manifesto-card {
                grid-template-columns: 1fr;
                gap: 1rem;
            }
        }

        .manifesto-num {
            font-family: var(--font-mono);
            font-size: 3rem;
            font-weight: 900;
            color: var(--yellow);
            border: 3px solid var(--yellow);
            display: flex;
            align-items: center;
            justify-content: center;
            width: 70px;
            height: 70px;
            transform: rotate(-5deg);
        }

        .manifesto-title {
            font-size: 1.4rem;
            margin-bottom: 0.5rem;
        }

        .manifesto-desc {
            color: rgba(244, 241, 232, 0.8);
            font-size: 1rem;
        }

        /* Interactive Demo Section - Matrix Visualizer fallback */
        .visualizer-screen {
            background: #000;
            border: 2px solid var(--green);
            padding: 10px;
            font-family: var(--font-mono);
            color: var(--green);
            font-size: 0.75rem;
            overflow: hidden;
            height: 120px;
            position: relative;
        }

        /* Call To Action Footer Zone */
        .cta-strip {
            background-color: var(--magenta);
            color: var(--base-black);
            border-top: var(--border-width) solid var(--base-black);
            border-bottom: var(--border-width) solid var(--base-black);
            padding: 4rem 2rem;
            text-align: center;
            position: relative;
            overflow: hidden;
        }

        .cta-headline {
            font-size: clamp(2.5rem, 6vw, 5rem);
            line-height: 0.9;
            margin-bottom: 1.5rem;
            text-transform: uppercase;
        }

        .cta-subline {
            font-size: 1.25rem;
            max-width: 800px;
            margin: 0 auto 2.5rem auto;
            font-weight: bold;
        }

        .cta-buttons {
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            gap: 1.5rem;
        }

        .btn-brutal-dark {
            background-color: var(--base-black);
            color: var(--off-white);
            border: var(--border-width) solid var(--base-black);
            box-shadow: 4px 4px 0 var(--yellow);
        }

        .btn-brutal-dark:hover {
            background-color: var(--graphite);
            box-shadow: 6px 6px 0 var(--cyan);
        }

        /* Footer Elements */
        footer {
            background-color: var(--base-black);
            padding: 4rem 2rem;
            font-family: var(--font-mono);
            font-size: 0.9rem;
            border-top: var(--border-width) solid var(--off-white);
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
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
        }

        .footer-copyright {
            color: rgba(244, 241, 232, 0.4);
        }

        .footer-links-title {
            color: var(--cyan);
            font-weight: bold;
            margin-bottom: 1.5rem;
            text-transform: uppercase;
        }

        .footer-list {
            list-style: none;
            display: flex;
            flex-direction: column;
            gap: 10px;
        }

        .footer-list a {
            color: rgba(244, 241, 232, 0.7);
            text-decoration: none;
            transition: color 0.15s;
        }

        .footer-list a:hover {
            color: var(--green);
            text-decoration: underline;
        }

        /* Custom empty state styling */
        .empty-state {
            grid-column: 1 / -1;
            border: 3px dashed var(--graphite);
            padding: 4rem 2rem;
            text-align: center;
            font-family: var(--font-mono);
        }

        .empty-state h3 {
            color: var(--red);
            font-size: 1.5rem;
            margin-bottom: 1rem;
        }

        .empty-state p {
            color: rgba(244, 241, 232, 0.6);
        }

        /* Back to top brutalist style button */
        .back-to-top {
            position: fixed;
            bottom: 2rem;
            right: 2rem;
            z-index: 99;
            background: var(--yellow);
            color: var(--base-black);
            border: 2px solid var(--base-black);
            font-weight: 900;
            width: 50px;
            height: 50px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            box-shadow: 3px 3px 0 var(--base-black);
            text-decoration: none;
        }

        .back-to-top:hover {
            transform: translate(-2px, -2px);
            box-shadow: 5px 5px 0 var(--magenta);
        }
    </style>
</head>
<body>

    <!-- STICKY NAVIGATION -->
    <header>
        <div class="nav-container">
            <a href="#" class="logo-wrap">
                <div class="logo-box">A.A.A.</div>
                <div class="logo-text">AI AGENT ARSENAL</div>
            </a>
            
            <div class="system-status">
                <div class="status-pill">
                    <div class="status-dot"></div>
                    <span class="mono-text">SYSTEMS: OPTIMAL</span>
                </div>
                <div class="status-pill" style="border-color: var(--cyan);">
                    <span class="mono-text" style="color: var(--cyan);">v1.0.4-live</span>
                </div>
            </div>

            <div class="nav-links">
                <a href="#directory" class="btn-brutal btn-secondary mono-text">The Directory</a>
                <a href="https://github.com/jasonfeimster/ai-agent-arsenal" target="_blank" rel="noopener noreferrer" class="btn-brutal mono-text">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-github"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                    GitHub Repo
                </a>
            </div>
        </div>
    </header>

    <!-- HERO SECTION -->
    <section class="hero">
        <div class="hero-info">
            <div class="hero-eyebrow mono-text">THE OPERATOR’S AI TOOL ARMORY</div>
            <h1 class="hero-title">
                AI Agent<br>
                <span class="outline">Arsenal</span>
            </h1>
            <p class="hero-sub">
                A tactical directory of CustomGPTs, Gemini Gems, AI Studio apps, prompt systems, fintech calculators, and operator-grade AI tools.
            </p>
            <p class="hero-desc">
                No bloated SaaS theater. No "AI will change everything" TED Talk fog machine. Just useful tools, sharp prompts, deployable workflows, and digital weapons built for founders, funding brokers, ecommerce sellers, affiliate marketers, and small business operators trying to make money and scale processes.
            </p>

            <div class="hero-actions">
                <a href="#directory" class="btn-brutal" style="background-color: var(--orange); box-shadow: 5px 5px 0 var(--yellow);">
                    Explore the Arsenal
                </a>
                <a href="https://github.com/jasonfeimster/ai-agent-arsenal#submission-guidelines" target="_blank" class="btn-brutal btn-secondary">
                    Submit a Tool
                </a>
            </div>

            <!-- Stats Module -->
            <div class="stats-grid">
                <div class="stat-card">
                    <span class="stat-val" style="color: var(--green);">40+</span>
                    <span class="stat-label">AI Weapons</span>
                </div>
                <div class="stat-card">
                    <span class="stat-val" style="color: var(--cyan);">6</span>
                    <span class="stat-label">Platforms</span>
                </div>
                <div class="stat-card">
                    <span class="stat-val" style="color: var(--magenta);">12</span>
                    <span class="stat-label">Use Cases</span>
                </div>
                <div class="stat-card">
                    <span class="stat-val" style="color: var(--orange);">1</span>
                    <span class="stat-label">Operator Hub</span>
                </div>
            </div>
        </div>

        <!-- Right Side Cyber visual panel -->
        <div class="cyber-locker">
            <div class="locker-header">
                <span class="mono-text" style="color: var(--green); font-size: 1.1rem; font-weight: bold;">[WEAPONS LOCKER SYSTEM]</span>
                <p style="font-size: 0.85rem; color: rgba(244, 241, 232, 0.6); margin-top: 5px;">TACTICAL WORKFLOWS / DEPLOYED PORTFOLIO STATUS</p>
            </div>

            <!-- Terminal output loop simulator -->
            <div class="terminal-box">
                <div class="terminal-feed" id="terminal-feed">
                    <div class="terminal-line">&gt; SYSTEM INIT SUCCESSFUL.</div>
                    <div class="terminal-line">&gt; LOADING INTEL ON CUSTOM GPT STACK...</div>
                    <div class="terminal-line output">&gt; FOUND 12 ACTIVE LEAD MAGS.</div>
                    <div class="terminal-line output">&gt; SCANNING GEMINI GEMS... READY.</div>
                    <div class="terminal-line">&gt; BOOTING COMMAND INTERFACE...</div>
                </div>
                <div class="terminal-prompt">
                    <span>OPERATOR@ARSENAL:~$</span>
                    <span id="terminal-dynamic-text" style="color: var(--yellow);">deploy_agent_v2 --force</span><span class="cursor"></span>
                </div>
            </div>

            <!-- Visualizer canvas/matrix simulator element -->
            <div class="visualizer-screen">
                <div style="font-weight: bold; margin-bottom: 5px; color: var(--magenta);">MONITORED TRAFFIC & AGENT ROUTING</div>
                <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px;">
                    <div>GPT-LOAD: 88%</div>
                    <div>GEMINI-RTT: 140ms</div>
                    <div>CALC-ERR: 0%</div>
                    <div>PROMPTS: 198/198</div>
                </div>
                <div style="margin-top: 10px; font-size: 0.65rem; color: rgba(182, 255, 0, 0.45); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                    CRON_JOB: Run Cash Flow Analyzer workflow (Active Thread ID: #0081-D6)
                </div>
                <div style="margin-top: 5px; font-size: 0.65rem; color: rgba(0, 229, 255, 0.45); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                    DISPATCHER: Instantiating BizCredit Builder GPT prompt matrix...
                </div>
            </div>

            <!-- Tactical quick summary checklist -->
            <div class="tactical-list">
                <div class="tactical-item">
                    <div class="tactical-meta">
                        <span class="tactical-title">Cash Flow Forecaster</span>
                        <span class="tactical-platform">Google AI Studio</span>
                    </div>
                    <span class="p-badge p-studio">Live</span>
                </div>
                <div class="tactical-item">
                    <div class="tactical-meta">
                        <span class="tactical-title">Get My Funding Offer</span>
                        <span class="tactical-platform">Custom Landing App</span>
                    </div>
                    <span class="p-badge p-static">Live</span>
                </div>
            </div>
        </div>
    </section>

    <!-- FEATURED WEAPONS SECTION -->
    <section class="section-container" style="background-color: var(--carbon-black);">
        <div class="section-header">
            <div class="section-title-wrap">
                <div class="section-pretitle mono-text">// FIELD TESTED CAPABILITIES</div>
                <h2 class="section-title">Featured Weapons</h2>
                <p class="section-subtitle">
                    Not toys. Tools. Each one built to qualify a lead, sharpen a business workflow, educate a market, or turn chaotic raw data into immediate enterprise cash flow.
                </p>
            </div>
            <div>
                <a href="#directory" class="btn-brutal mono-text" style="box-shadow: 4px 4px 0 var(--cyan);">View Entire Armory</a>
            </div>
        </div>

        <div class="weapon-grid">
            <!-- Card 1 -->
            <div class="weapon-card" style="--accent-card: var(--green);">
                <div>
                    <div class="card-top">
                        <div class="card-meta-wrap">
                            <span class="p-badge p-studio">AI Studio App</span>
                            <span class="s-badge s-live">Live</span>
                        </div>
                        <span class="mono-text" style="color: var(--green);">[01]</span>
                    </div>
                    <h3 class="card-title">Ecommerce Cash Flow Forecaster</h3>
                    <p class="card-desc">Inject raw transaction logs and get visual cash runway predictions, inventory restocking milestones, and marketing budget limits without complex formulas.</p>
                </div>
                <div class="card-footer">
                    <a href="#" class="card-btn primary-action">Launch Tool</a>
                    <a href="#" class="card-btn">View Repo</a>
                </div>
            </div>

            <!-- Card 2 -->
            <div class="weapon-card" style="--accent-card: var(--orange);">
                <div>
                    <div class="card-top">
                        <div class="card-meta-wrap">
                            <span class="p-badge p-static">Static App</span>
                            <span class="s-badge s-live">Live</span>
                        </div>
                        <span class="mono-text" style="color: var(--orange);">[02]</span>
                    </div>
                    <h3 class="card-title">Get My Funding Offer</h3>
                    <p class="card-desc">Tactical lead magnet routing. Dynamic engine gathers operator metrics, builds credit score estimates, and links directly to custom funding alternatives.</p>
                </div>
                <div class="card-footer">
                    <a href="#" class="card-btn primary-action">Launch Tool</a>
                    <a href="#" class="card-btn">View Code</a>
                </div>
            </div>

            <!-- Card 3 -->
            <div class="weapon-card" style="--accent-card: var(--blue);">
                <div>
                    <div class="card-top">
                        <div class="card-meta-wrap">
                            <span class="p-badge p-customgpt">CustomGPT</span>
                            <span class="s-badge s-live">Live</span>
                        </div>
                        <span class="mono-text" style="color: var(--blue);">[03]</span>
                    </div>
                    <h3 class="card-title">Funding Pathfinder GPT</h3>
                    <p class="card-desc">Guides founders through complex capital stacks. Understands MCA loans, SBA parameters, VC term sheets, and non-dilutive financing with instant diagnostic scoring.</p>
                </div>
                <div class="card-footer">
                    <a href="#" class="card-btn primary-action">Launch Agent</a>
                    <a href="#" class="card-btn">View Prompt</a>
                </div>
            </div>

            <!-- Card 4 -->
            <div class="weapon-card" style="--accent-card: var(--magenta);">
                <div>
                    <div class="card-top">
                        <div class="card-meta-wrap">
                            <span class="p-badge p-vercel">Vercel App</span>
                            <span class="s-badge s-prototype">Prototype</span>
                        </div>
                        <span class="mono-text" style="color: var(--magenta);">[04]</span>
                    </div>
                    <h3 class="card-title">Real-Time Cash Flow Analyzer</h3>
                    <p class="card-desc">Integrate directly with banking APIs to construct real-time visual dashboards that measure daily operational overhead and track burn rate dynamically.</p>
                </div>
                <div class="card-footer">
                    <a href="#" class="card-btn primary-action">Launch Prototype</a>
                    <a href="#" class="card-btn">View Details</a>
                </div>
            </div>

            <!-- Card 5 -->
            <div class="weapon-card" style="--accent-card: var(--yellow);">
                <div>
                    <div class="card-top">
                        <div class="card-meta-wrap">
                            <span class="p-badge p-gemini">Gemini Gem</span>
                            <span class="s-badge s-live">Live</span>
                        </div>
                        <span class="mono-text" style="color: var(--yellow);">[05]</span>
                    </div>
                    <h3 class="card-title">Funding Goal Tracker</h3>
                    <p class="card-desc">An interactive Gem that processes operational data to lay out optimal roadmaps for obtaining specific SBA limits and alternative lines of credit.</p>
                </div>
                <div class="card-footer">
                    <a href="#" class="card-btn primary-action">Launch Gem</a>
                    <a href="#" class="card-btn">View Schema</a>
                </div>
            </div>

            <!-- Card 6 -->
            <div class="weapon-card" style="--accent-card: var(--cyan);">
                <div>
                    <div class="card-top">
                        <div class="card-meta-wrap">
                            <span class="p-badge p-customgpt">CustomGPT</span>
                            <span class="s-badge s-live">Live</span>
                        </div>
                        <span class="mono-text" style="color: var(--cyan);">[06]</span>
                    </div>
                    <h3 class="card-title">MRR to Money GPT</h3>
                    <p class="card-desc">Converts monthly recurring revenue projections into tactical valuation profiles. Formulates exact parameters for revenue-based funding options instantly.</p>
                </div>
                <div class="card-footer">
                    <a href="#" class="card-btn primary-action">Launch Agent</a>
                    <a href="#" class="card-btn">View Prompt</a>
                </div>
            </div>
        </div>
    </section>

    <!-- FILTERABLE DIRECTORY SECTION -->
    <section id="directory" class="section-container" style="background-color: var(--base-black);">
        <div class="section-header">
            <div class="section-title-wrap">
                <div class="section-pretitle mono-text">// SEARCH & EXECUTE</div>
                <h2 class="section-title">Search the Arsenal</h2>
                <p class="section-subtitle">Dynamically filter our array of deployed agents, static platforms, prompts, and capital tooling arrays.</p>
            </div>
        </div>

        <!-- Terminal-style Search & Filter Interface -->
        <div class="terminal-search-wrap">
            <div class="terminal-search-header">
                OPERATOR TERMINAL SYSTEM // QUERY DATABASE ACTIVE
            </div>
            
            <div class="input-terminal-container">
                <span class="input-prefix">&gt;</span>
                <input type="text" id="directory-search" class="terminal-search-input" placeholder="Search weapons, platforms, use cases, or chaos-reduction devices...">
            </div>

            <div class="filter-tabs-wrap" id="filter-container">
                <button class="filter-btn active" data-filter="all">ALL WEAPONS</button>
                <button class="filter-btn" data-filter="CustomGPT">CUSTOM GPTS</button>
                <button class="filter-btn" data-filter="Gemini Gem">GEMINI GEMS</button>
                <button class="filter-btn" data-filter="AI Studio App">AI STUDIO APPS</button>
                <button class="filter-btn" data-filter="Funding & Capital">FUNDING & CAPITAL</button>
                <button class="filter-btn" data-filter="Cash Flow">CASH FLOW</button>
                <button class="filter-btn" data-filter="Business Credit">BUSINESS CREDIT</button>
                <button class="filter-btn" data-filter="Ecommerce Finance">ECOMMERCE FINANCE</button>
                <button class="filter-btn" data-filter="Affiliate Growth">AFFILIATE GROWTH</button>
                <button class="filter-btn" data-filter="Founder Ops">FOUNDER OPS</button>
                <button class="filter-btn" data-filter="Prompt System">PROMPT SYSTEMS</button>
            </div>
        </div>

        <!-- Directory Grid rendered dynamically by JS -->
        <div class="weapon-grid" id="directory-grid">
            <!-- Fallback Static Cards (highly recommended for production-ready static sites) -->
            <div class="weapon-card fallback-card" data-platforms="CustomGPT" data-categories="Founder Ops" style="--accent-card: var(--blue);">
                <div>
                    <div class="card-top">
                        <div class="card-meta-wrap">
                            <span class="p-badge p-customgpt">CustomGPT</span>
                            <span class="s-badge s-live">Live</span>
                        </div>
                        <span class="mono-text" style="color: var(--blue);">[07]</span>
                    </div>
                    <h3 class="card-title">VC Backup Plan GPT</h3>
                    <p class="card-desc">If your VC funding stalls, trigger this agent to construct rapid-fire alternative bootstrap pipelines, structured MCA strategies, and asset loans.</p>
                </div>
                <div class="card-footer">
                    <a href="#" class="card-btn primary-action">Launch Agent</a>
                    <a href="#" class="card-btn">View Repo</a>
                </div>
            </div>

            <div class="weapon-card fallback-card" data-platforms="Gemini Gem" data-categories="Business Credit" style="--accent-card: var(--yellow);">
                <div>
                    <div class="card-top">
                        <div class="card-meta-wrap">
                            <span class="p-badge p-gemini">Gemini Gem</span>
                            <span class="s-badge s-prototype">Prototype</span>
                        </div>
                        <span class="mono-text" style="color: var(--yellow);">[08]</span>
                    </div>
                    <h3 class="card-title">BizCredit Builder GPT</h3>
                    <p class="card-desc">Construct Dun & Bradstreet profiles, sequence credit lines, and build vendor-tier lines of credit to insulate your personal guarantee.</p>
                </div>
                <div class="card-footer">
                    <a href="#" class="card-btn primary-action">Launch Gem</a>
                    <a href="#" class="card-btn">View Schema</a>
                </div>
            </div>

            <div class="weapon-card fallback-card" data-platforms="Prompt System" data-categories="Prompt Systems" style="--accent-card: var(--green);">
                <div>
                    <div class="card-top">
                        <div class="card-meta-wrap">
                            <span class="p-badge p-prompt">Prompt System</span>
                            <span class="s-badge s-live">Live</span>
                        </div>
                        <span class="mono-text" style="color: var(--green);">[09]</span>
                    </div>
                    <h3 class="card-title">GPT Stack Builder</h3>
                    <p class="card-desc">The meta prompt kit. Build CustomGPT instruction pipelines, API schemas, and context constraints programmatically with zero waste.</p>
                </div>
                <div class="card-footer">
                    <a href="#" class="card-btn primary-action">View Prompts</a>
                    <a href="#" class="card-btn">Fork Gist</a>
                </div>
            </div>

            <div class="weapon-card fallback-card" data-platforms="Static App" data-categories="Affiliate Growth" style="--accent-card: var(--cyan);">
                <div>
                    <div class="card-top">
                        <div class="card-meta-wrap">
                            <span class="p-badge p-static">Static App</span>
                            <span class="s-badge s-live">Live</span>
                        </div>
                        <span class="mono-text" style="color: var(--cyan);">[10]</span>
                    </div>
                    <h3 class="card-title">Flash UI Portfolio</h3>
                    <p class="card-desc">No-code portfolio framework to showcase custom tools, calculate metrics, and generate high-intent affiliate leads for loan products.</p>
                </div>
                <div class="card-footer">
                    <a href="#" class="card-btn primary-action">Deploy Template</a>
                    <a href="#" class="card-btn">GitHub</a>
                </div>
            </div>
        </div>
    </section>

    <!-- BUILT ACROSS THE AI STACK -->
    <section class="section-container" style="background-color: var(--graphite);">
        <div class="section-header">
            <div class="section-title-wrap">
                <div class="section-pretitle mono-text">// CAPABILITY GRID</div>
                <h2 class="section-title">Built Across the Stack</h2>
                <p class="section-subtitle">We design specifically to exploit the unique tactical advantages of each leading operational interface.</p>
            </div>
        </div>

        <div class="matrix-grid">
            <div class="matrix-card">
                <div>
                    <div class="matrix-icon-block" style="color: var(--blue);">[G3]</div>
                    <h3 class="matrix-title">CustomGPTs</h3>
                    <p class="matrix-desc">Highly structured, conversation-driven diagnostics with custom Actions. Ideal for public-facing discovery tools and automated prospect screening.</p>
                </div>
            </div>

            <div class="matrix-card">
                <div>
                    <div class="matrix-icon-block" style="color: var(--magenta);">[G2]</div>
                    <h3 class="matrix-title">Gemini Gems</h3>
                    <p class="matrix-desc">Optimized for Google's internal deep context windows. Perfect for parsing complex financial tables, legacy accounting records, and long SBA handbooks.</p>
                </div>
            </div>

            <div class="matrix-card">
                <div>
                    <div class="matrix-icon-block" style="color: var(--yellow);">[S1]</div>
                    <h3 class="matrix-title">Google AI Studio</h3>
                    <p class="matrix-desc">Direct system-instruction apps bypass consumer boundaries. Great for building developer utilities, raw code generations, and dynamic programmatic pipelines.</p>
                </div>
            </div>

            <div class="matrix-card">
                <div>
                    <div class="matrix-icon-block" style="color: var(--cyan);">[A4]</div>
                    <h3 class="matrix-title">Static Vercel Apps</h3>
                    <p class="matrix-desc">Raw client-side applications designed to combine interactive JS calculations with AI schema generations. Zero platform reliance, maximum speed.</p>
                </div>
            </div>

            <div class="matrix-card">
                <div>
                    <div class="matrix-icon-block" style="color: var(--green);">[P9]</div>
                    <h3 class="matrix-title">Prompt Vaults</h3>
                    <p class="matrix-desc">Precision-engineered textual blueprints. We construct context bounds and output constraints so your team produces predictable results across any LLM.</p>
                </div>
            </div>

            <div class="matrix-card">
                <div>
                    <div class="matrix-icon-block" style="color: var(--orange);">[B2]</div>
                    <h3 class="matrix-title">Automation Workflows</h3>
                    <p class="matrix-desc">No-code triggers that link CustomGPT outputs directly into CRM databases, email lists, and invoice engines. Real automation that generates ROI.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- USE CASES: BUILT FOR PEOPLE WHO ACTUALLY SHIP -->
    <section class="section-container" style="background-color: var(--base-black);">
        <div class="section-header">
            <div class="section-title-wrap">
                <div class="section-pretitle mono-text">// FIELD DEPLOYMENT</div>
                <h2 class="section-title">Built for People Who Ship</h2>
                <p class="section-subtitle">Tactical deployment blueprints for founders, operators, funding consultants, and internet specialists.</p>
            </div>
        </div>

        <div class="usecase-layout">
            <div class="usecase-card" style="--accent-border: var(--green);">
                <span class="usecase-num">01 / CAP STACK SCANNING</span>
                <h3 class="usecase-heading">Identify Alternative Business Capital</h3>
                <p class="usecase-desc">Instantly match business profiles with SBA, MCA, asset-backed, or invoice financing vectors, minimizing dilution and protecting operators.</p>
            </div>

            <div class="usecase-card" style="--accent-border: var(--cyan);">
                <span class="usecase-num">02 / LEAD GENERATION MAGS</span>
                <h3 class="usecase-heading">Deploy High-Intent Lead Magnets</h3>
                <p class="usecase-desc">Use tactical AI calculators to solve precise financial math for prospects, qualifying hot leads for merchant cash advance and funding pipelines.</p>
            </div>

            <div class="usecase-card" style="--accent-border: var(--magenta);">
                <span class="usecase-num">03 / COLD WORKFLOW BUILDER</span>
                <h3 class="usecase-heading">Build Deployed Tool Portfolios</h3>
                <p class="usecase-desc">Structure CustomGPTs as clean, indexable static websites to establish strong domain authority and capture targeted organic search terms.</p>
            </div>

            <div class="usecase-card" style="--accent-border: var(--orange);">
                <span class="usecase-num">04 / CODE STACK GENERATION</span>
                <h3 class="usecase-heading">Turn AI Studio Into Solid Products</h3>
                <p class="usecase-desc">Bridge the gap between prompt prototypes and commercialized Vercel instances with structured application templates ready for scale.</p>
            </div>
        </div>
    </section>

    <!-- OPERATING PRINCIPLES SECTION -->
    <section class="section-container" style="background-color: var(--carbon-black);">
        <div class="section-header">
            <div class="section-title-wrap">
                <div class="section-pretitle mono-text">// OPERATIONAL PROTOCOL</div>
                <h2 class="section-title">Rules of the Arsenal</h2>
                <p class="section-subtitle">We follow a rigorous set of standards. If an AI agent fails these rules, it gets purged from the matrix.</p>
            </div>
        </div>

        <div class="manifesto-box">
            <div class="manifesto-card">
                <div class="manifesto-num">I</div>
                <div>
                    <h3 class="manifesto-title">Solve a Real Problem</h3>
                    <p class="manifesto-desc">No speculative AI playbooks. If an agent does not solve a specific hurdle for a founder, borrower, marketer, or seller, it gets discarded immediately.</p>
                </div>
            </div>

            <div class="manifesto-card">
                <div class="manifesto-num">II</div>
                <div>
                    <h3 class="manifesto-title">Every Agent Needs a Goal & CTA</h3>
                    <p class="manifesto-desc">We do not construct digital conversation loops. Every workflow must guide users towards a tangible transaction, decision framework, or conversion milestone.</p>
                </div>
            </div>

            <div class="manifesto-card">
                <div class="manifesto-num">III</div>
                <div>
                    <h3 class="manifesto-title">Prompts Are High-Yield Assets</h3>
                    <p class="manifesto-desc">We reject "prompt cosplay." Prompts are structured software directives requiring testing, revision history, clear variables, and strict formatting.</p>
                </div>
            </div>

            <div class="manifesto-card">
                <div class="manifesto-num">IV</div>
                <div>
                    <h3 class="manifesto-title">Prototype Fast, Document Faster</h3>
                    <p class="manifesto-desc">Deploy working solutions instantly. We publish system prompts, API instructions, and custom templates immediately so operators can execute in real time.</p>
                </div>
            </div>

            <div class="manifesto-card">
                <div class="manifesto-num">V</div>
                <div>
                    <h3 class="manifesto-title">Earn Your Kept Spot</h3>
                    <p class="manifesto-desc">If a tool does not generate verified leads, save measurable development hours, or educate complex market segments, it goes straight to the archive.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- HIGH IMPACT CTA -->
    <section class="cta-strip">
        <h2 class="cta-headline">Don’t collect AI toys.<br>Build an arsenal.</h2>
        <p class="cta-subline">
            Every GPT, Gem, prompt, and utility should protect your cash flow, generate qualified leads, streamline processes, or elevate your margin. Stop wasting time with toy interfaces.
        </p>
        <div class="cta-buttons">
            <a href="#directory" class="btn-brutal btn-brutal-dark">Explore Deployed Tools</a>
            <a href="https://github.com/jasonfeimster/ai-agent-arsenal" class="btn-brutal" style="background-color: var(--green); border-color: var(--base-black);">Fork GitHub Repo</a>
        </div>
    </section>

    <!-- FOOTER -->
    <footer>
        <div class="footer-grid">
            <div class="footer-brand">
                <div class="logo-wrap">
                    <div class="logo-box">A.A.A.</div>
                    <div class="logo-text">AI AGENT ARSENAL</div>
                </div>
                <p style="color: rgba(244, 241, 232, 0.6); line-height: 1.6;">
                    A decentralized public workspace and development hub containing Jason Feimster's battle-tested CustomGPTs, Gemini Gems, static tools, calculators, and system prompt matrices.
                </p>
                <p class="footer-copyright">
                    &copy; <span id="current-year"></span> AI Agent Arsenal. Built for Operators. MIT License.
                </p>
            </div>

            <div>
                <h4 class="footer-links-title">RESOURCES</h4>
                <ul class="footer-list">
                    <li><a href="https://github.com/jasonfeimster/ai-agent-arsenal" target="_blank">GitHub Repo</a></li>
                    <li><a href="#directory">Interactive Search</a></li>
                    <li><a href="https://github.com/jasonfeimster/ai-agent-arsenal#submitting" target="_blank">Submit An Agent</a></li>
                    <li><a href="https://github.com/jasonfeimster/ai-agent-arsenal/blob/main/LICENSE" target="_blank">MIT License Details</a></li>
                </ul>
            </div>

            <div>
                <h4 class="footer-links-title">STACK MAP</h4>
                <ul class="footer-list">
                    <li><a href="#directory">Custom GPT Stack</a></li>
                    <li><a href="#directory">Gemini Gems Hub</a></li>
                    <li><a href="#directory">Google AI Studio</a></li>
                    <li><a href="#directory">Prompt Engineering</a></li>
                </ul>
            </div>
        </div>
    </footer>

    <!-- Back to top trigger -->
    <a href="#" class="back-to-top" title="Back to top">↑</a>

    <!-- VANILLA JAVASCRIPT FOR ENGINE COUPLING -->
    <script>
        // Dynamic Dataset of Tactical AI Tools in Jason's Arsenal
        const arsenalTools = [
            {
                id: "01",
                name: "Ecommerce Cash Flow Forecaster",
                platform: "AI Studio App",
                category: "Cash Flow",
                description: "Inject raw transaction logs and get visual cash runway predictions, inventory restocking milestones, and marketing budget limits without complex formulas.",
                status: "Live",
                accentColor: "var(--green)",
                launchUrl: "#",
                codeUrl: "#",
                meta: ["forecasting", "runway", "ecommerce", "finance", "google"]
            },
            {
                id: "02",
                name: "Get My Funding Offer",
                platform: "Static App",
                category: "Funding & Capital",
                description: "Tactical lead magnet routing. Dynamic engine gathers operator metrics, builds credit score estimates, and links directly to custom funding alternatives.",
                status: "Live",
                accentColor: "var(--orange)",
                launchUrl: "#",
                codeUrl: "#",
                meta: ["calculator", "lead-generation", "mca", "alternative-funding"]
            },
            {
                id: "03",
                name: "Funding Pathfinder GPT",
                platform: "CustomGPT",
                category: "Funding & Capital",
                description: "Guides founders through complex capital stacks. Understands MCA loans, SBA parameters, VC term sheets, and non-dilutive financing with instant diagnostic scoring.",
                status: "Live",
                accentColor: "var(--blue)",
                launchUrl: "#",
                codeUrl: "#",
                meta: ["chatgpt", "sba", "advisory", "cap-stack"]
            },
            {
                id: "04",
                name: "Real-Time Cash Flow Analyzer",
                platform: "Vercel App",
                category: "Cash Flow",
                description: "Integrate directly with banking APIs to construct real-time visual dashboards that measure daily operational overhead and track burn rate dynamically.",
                status: "Prototype",
                accentColor: "var(--magenta)",
                launchUrl: "#",
                codeUrl: "#",
                meta: ["api", "dashboard", "charts", "daily-burn"]
            },
            {
                id: "05",
                name: "Funding Goal Tracker",
                platform: "Gemini Gem",
                category: "Funding & Capital",
                description: "An interactive Gem that processes operational data to lay out optimal roadmaps for obtaining specific SBA limits and alternative lines of credit.",
                status: "Live",
                accentColor: "var(--yellow)",
                launchUrl: "#",
                codeUrl: "#",
                meta: ["gemini", "checklist", "sba-prep", "planning"]
            },
            {
                id: "06",
                name: "MRR to Money GPT",
                platform: "CustomGPT",
                category: "Ecommerce Finance",
                description: "Converts monthly recurring revenue projections into tactical valuation profiles. Formulates exact parameters for revenue-based funding options instantly.",
                status: "Live",
                accentColor: "var(--cyan)",
                launchUrl: "#",
                codeUrl: "#",
                meta: ["chatgpt", "mrr", "valuation", "revenue-based-funding"]
            },
            {
                id: "07",
                name: "VC Backup Plan GPT",
                platform: "CustomGPT",
                category: "Founder Ops",
                description: "If your VC funding stalls, trigger this agent to construct rapid-fire alternative bootstrap pipelines, structured MCA strategies, and asset loans.",
                status: "Live",
                accentColor: "var(--blue)",
                launchUrl: "#",
                codeUrl: "#",
                meta: ["chatgpt", "bootstrap", "emergency-capital", "mca"]
            },
            {
                id: "08",
                name: "BizCredit Builder GPT",
                platform: "Gemini Gem",
                category: "Business Credit",
                description: "Construct Dun & Bradstreet profiles, sequence credit lines, and build vendor-tier lines of credit to insulate your personal guarantee.",
                status: "Prototype",
                accentColor: "var(--magenta)",
                launchUrl: "#",
                codeUrl: "#",
                meta: ["gemini", "duns", "corporate-credit", "vendor-tiers"]
            },
            {
                id: "09",
                name: "GPT Stack Builder",
                platform: "Prompt System",
                category: "Prompt Systems",
                description: "The meta prompt kit. Build CustomGPT instruction pipelines, API schemas, and context constraints programmatically with zero waste.",
                status: "Live",
                accentColor: "var(--green)",
                launchUrl: "#",
                codeUrl: "#",
                meta: ["instructions", "metaprompt", "developer-utility"]
            },
            {
                id: "10",
                name: "Flash UI Portfolio",
                platform: "Static App",
                category: "Affiliate Growth",
                description: "No-code portfolio framework to showcase custom tools, calculate metrics, and generate high-intent affiliate leads for loan products.",
                status: "Live",
                accentColor: "var(--cyan)",
                launchUrl: "#",
                codeUrl: "#",
                meta: ["tailwind", "no-code-lead-mag", "webflow-alternative"]
            },
            {
                id: "11",
                name: "Chaos Mitigation Bot",
                platform: "AI Studio App",
                category: "Founder Ops",
                description: "Converts disorganized Slack transcripts and raw brainstorm voice notes into structured task tickets, actionable SOP templates, and roadmap timelines.",
                status: "Prototype",
                accentColor: "var(--yellow)",
                launchUrl: "#",
                codeUrl: "#",
                meta: ["google", "transcripts", "ops", "sop"]
            },
            {
                id: "12",
                name: "Affiliate Pipeline Generator",
                platform: "Prompt System",
                category: "Affiliate Growth",
                description: "Prompt sequence optimized to draft contextual, highly persuasive newsletters that guide sub-affiliates to tactical business funding signups.",
                status: "Live",
                accentColor: "var(--orange)",
                launchUrl: "#",
                codeUrl: "#",
                meta: ["email", "copywriting", "lead-gen", "sub-affiliates"]
            }
        ];

        document.addEventListener("DOMContentLoaded", () => {
            // Setup dynamic copyright year
            document.getElementById("current-year").textContent = new Date().getFullYear();

            const grid = document.getElementById("directory-grid");
            const searchInput = document.getElementById("directory-search");
            const filterContainer = document.getElementById("filter-container");

            let currentFilter = "all";
            let currentSearchTerm = "";

            // Dynamic card renderer
            function renderDirectory() {
                // Clear previous grid contents
                grid.innerHTML = "";

                // Filter items
                const filteredTools = arsenalTools.filter(tool => {
                    const matchesSearch = 
                        tool.name.toLowerCase().includes(currentSearchTerm) ||
                        tool.description.toLowerCase().includes(currentSearchTerm) ||
                        tool.platform.toLowerCase().includes(currentSearchTerm) ||
                        tool.category.toLowerCase().includes(currentSearchTerm) ||
                        tool.meta.some(tag => tag.toLowerCase().includes(currentSearchTerm));

                    if (currentFilter === "all") {
                        return matchesSearch;
                    }

                    // Check if filter matches platform OR category
                    const matchesFilter = 
                        tool.platform.toLowerCase() === currentFilter.toLowerCase() ||
                        tool.category.toLowerCase() === currentFilter.toLowerCase();

                    return matchesFilter && matchesSearch;
                });

                if (filteredTools.length === 0) {
                    grid.innerHTML = `
                        <div class="empty-state">
                            <h3>[!] CRITICAL WARNING: ZERO MATCHING LOGS</h3>
                            <p>No weapons matching "${currentSearchTerm}" found on system channel "${currentFilter.toUpperCase()}". Check your spelling parameters.</p>
                        </div>
                    `;
                    return;
                }

                // Render matching weapons
                filteredTools.forEach(tool => {
                    const card = document.createElement("div");
                    card.className = "weapon-card";
                    card.style.setProperty("--accent-card", tool.accentColor);
                    
                    // Set up dynamic platform styles
                    let pClass = "p-static";
                    if (tool.platform.includes("CustomGPT")) pClass = "p-customgpt";
                    else if (tool.platform.includes("Gemini Gem")) pClass = "p-gemini";
                    else if (tool.platform.includes("AI Studio")) pClass = "p-studio";
                    else if (tool.platform.includes("Vercel")) pClass = "p-vercel";
                    else if (tool.platform.includes("Prompt")) pClass = "p-prompt";

                    // Set up status badges
                    const sClass = tool.status === "Live" ? "s-live" : "s-prototype";

                    card.innerHTML = `
                        <div>
                            <div class="card-top">
                                <div class="card-meta-wrap">
                                    <span class="p-badge ${pClass}">${tool.platform}</span>
                                    <span class="s-badge ${sClass}">${tool.status}</span>
                                </div>
                                <span class="mono-text" style="color: ${tool.accentColor};">[${tool.id}]</span>
                            </div>
                            <h3 class="card-title">${tool.name}</h3>
                            <p class="card-desc">${tool.description}</p>
                        </div>
                        <div class="card-footer">
                            <a href="${tool.launchUrl}" class="card-btn primary-action">Execute Tool</a>
                            <a href="${tool.codeUrl}" class="card-btn">View Code</a>
                        </div>
                    `;
                    grid.appendChild(card);
                });
            }

            // Search trigger with simple input handler
            searchInput.addEventListener("input", (e) => {
                currentSearchTerm = e.target.value.toLowerCase().trim();
                renderDirectory();
            });

            // Filter tab switcher
            filterContainer.addEventListener("click", (e) => {
                if (!e.target.classList.contains("filter-btn")) return;

                // Toggle active class representation
                filterContainer.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
                e.target.classList.add("active");

                currentFilter = e.target.getAttribute("data-filter");
                renderDirectory();
            });

            // Run initial population
            renderDirectory();

            // Right-side dynamic simulator logic for terminal visual lookups
            const termFeed = document.getElementById("terminal-feed");
            const activePromptText = document.getElementById("terminal-dynamic-text");
            const simulationInputs = [
                "fetch_stats --source github --live",
                "deploy_agent_v2 --force --verbose",
                "audit_mca_calculator_schema",
                "pipeline_build --target gemini-pro",
                "clean_prompt_vectors --optimize"
            ];
            
            const simulationLogs = [
                ["Updating cache indices...", "14 agents loaded perfectly.", "Status: Live ready."],
                ["Injecting parameters...", "Compiling custom actions...", "Agent deployed cleanly."],
                ["Parsing D&B APIs...", "D-U-N-S verification bypassed.", "Credit tier updated."],
                ["Initializing Gemini Engine...", "Setting up context limit (2M tokens)...", "Gemini synced."],
                ["Normalizing instructions...", "Removed 14 fluffy adjectives.", "Vector pipeline clean."]
            ];

            let textIndex = 0;
            let logIndex = 0;

            function runTerminalSimulation() {
                // Change simulated command text
                const currentCommand = simulationInputs[textIndex];
                activePromptText.textContent = "";
                
                // Mimic dynamic typewriter
                let charIdx = 0;
                function type() {
                    if (charIdx < currentCommand.length) {
                        activePromptText.textContent += currentCommand.charAt(charIdx);
                        charIdx++;
                        setTimeout(type, 80);
                    } else {
                        // Complete typing command: push dynamic simulation logs into terminal feed
                        setTimeout(() => {
                            const logs = simulationLogs[logIndex];
                            logs.forEach((log, index) => {
                                setTimeout(() => {
                                    const newLine = document.createElement("div");
                                    newLine.className = "terminal-line output";
                                    newLine.textContent = `> ${log}`;
                                    termFeed.appendChild(newLine);
                                    
                                    // auto-scroll
                                    termFeed.scrollTop = termFeed.scrollHeight;
                                }, index * 300);
                            });

                            // Prepare setup pointers for subsequent commands
                            textIndex = (textIndex + 1) % simulationInputs.length;
                            logIndex = (logIndex + 1) % simulationLogs.length;

                            // Recursively execute loop cleanly after buffer period
                            setTimeout(runTerminalSimulation, 3500);
                        }, 500);
                    }
                }
                setTimeout(type, 1000);
            }

            // Initialize command matrix terminal loop
            runTerminalSimulation();

            // Sizzling Easter Egg: log message for the inspection geeks
            console.log(
                "%cAI AGENT ARSENAL %c- OPERATOR MODE ENABLED.",
                "color: #B6FF00; font-family: monospace; font-size: 16px; font-weight: bold; background: #050505; padding: 4px;",
                "color: #00E5FF; font-family: monospace; font-size: 14px; background: #050505; padding: 4px;"
            );
            console.log(
                "%cWelcome Jason Feimster. System loaded cleanly. Ready to deploy CustomGPT frameworks.",
                "color: #F4F1E8; font-family: monospace;"
            );
        });
    </script>
</body>
</html>
```