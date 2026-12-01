const arsenalAssets = [
  {
    title: "AI Agent Generator",
    type: "custom-gpt",
    status: "Launch",
    color: "#c8ff00",
    description: "Generate role-specific AI agents with instructions, inputs, guardrails, actions, and deployment notes.",
    prompt: "Build an AI agent package for [AUDIENCE] that helps them accomplish [CORE_OFFER]. Include instructions, user inputs, action map, and deployment README."
  },
  {
    title: "Affiliate Commission Estimator",
    type: "custom-gpt",
    status: "Money",
    color: "#ff2bd6",
    description: "A lead-magnet calculator for partners who want to model monthly commission upside before joining.",
    prompt: "Create a static commission estimator for [BRAND_NAME] affiliates. Inputs: leads/month, close rate, average deal value, commission percent. CTA: [PRIMARY_ACTION]."
  },
  {
    title: "Funding Pathfinder GPT",
    type: "custom-gpt",
    status: "Capital",
    color: "#00e5ff",
    description: "Diagnoses funding fit, maps next steps, and routes users toward the right capital product.",
    prompt: "Design a Funding Pathfinder GPT for [AUDIENCE]. Diagnose funding readiness, recommend capital paths, and route to [PRIMARY_ACTION]."
  },
  {
    title: "Fundable Lead Finder",
    type: "agent",
    status: "Prospect",
    color: "#ff7a00",
    description: "Research agent for finding qualified funding prospects, enrichment fields, and outreach angles.",
    prompt: "Create an agent spec that finds fundable leads in [NICHE]. Include data sources, qualification rules, enrichment fields, and outreach prompts."
  },
  {
    title: "Get My Funding Offer",
    type: "template",
    status: "Landing",
    color: "#8b5cf6",
    description: "Landing page pattern for converting curious operators into funding applications.",
    prompt: "Generate landing page files for [BRAND_NAME]. Audience: [AUDIENCE]. Offer: [CORE_OFFER]. Primary action: [PRIMARY_ACTION]. Style: cyberpunk brutalist."
  },
  {
    title: "MRR to Money GPT",
    type: "custom-gpt",
    status: "SaaS",
    color: "#c8ff00",
    description: "Turns recurring revenue signals into funding, valuation, and cash-flow insight.",
    prompt: "Build a GPT that analyzes MRR, churn, CAC, runway, and growth rate to recommend financing options and next steps."
  },
  {
    title: "Real-Time Cash Flow Analyzer",
    type: "workflow",
    status: "Ops",
    color: "#00e5ff",
    description: "Workflow concept for ingesting revenue and expense data into a live cash-flow diagnosis.",
    prompt: "Design an automation workflow that analyzes cash flow in real time. Include triggers, data fields, outputs, alerts, and recommended integrations."
  },
  {
    title: "BizCredit Builder GPT",
    type: "custom-gpt",
    status: "Credit",
    color: "#ff2bd6",
    description: "Guides businesses through credit-building steps, documentation, and funding readiness.",
    prompt: "Create a BizCredit Builder GPT. It should assess business credit readiness and create a 30-day action plan."
  },
  {
    title: "Ecommerce Cash Flow Forecaster",
    type: "custom-gpt",
    status: "DTC",
    color: "#ff7a00",
    description: "Forecasts inventory, ad spend, revenue, and working-capital needs for ecommerce operators.",
    prompt: "Build an ecommerce cash-flow forecaster with inputs for inventory, AOV, conversion rate, ad spend, COGS, and runway."
  },
  {
    title: "Start Your Own Funding Agency",
    type: "template",
    status: "Offer",
    color: "#8b5cf6",
    description: "A partner onboarding funnel for new agency operators entering the funding game.",
    prompt: "Generate a partner recruitment landing page for a funding agency program. Include hero, benefits, proof, steps, FAQ, and application CTA."
  },
  {
    title: "Prompt Weapon Rack",
    type: "prompt",
    status: "Copy",
    color: "#c8ff00",
    description: "A prompt library interface for launch copy, outreach, lead qualification, and tool generation.",
    prompt: "Create a prompt pack for [BRAND_NAME] that covers landing pages, emails, SMS, sales scripts, and AI tool generation."
  },
  {
    title: "n8n Agent Workflow Map",
    type: "workflow",
    status: "Auto",
    color: "#00e5ff",
    description: "Maps repeatable agent automations across capture, enrichment, scoring, routing, and follow-up.",
    prompt: "Design an n8n workflow map for [CORE_OFFER]. Include trigger, nodes, API calls, data schema, error handling, and follow-up."
  }
];

const grid = document.querySelector("#assetGrid");
const searchInput = document.querySelector("#assetSearch");
const filterButtons = document.querySelectorAll("[data-filter]");
const toast = document.querySelector("#toast");
const year = document.querySelector("#year");
const commandMenu = document.querySelector("#commandMenu");
const commandInput = document.querySelector("#commandInput");
const commandResults = document.querySelector("#commandResults");
const openCommandButtons = document.querySelectorAll("[data-open-command]");
const cursorOrb = document.querySelector(".cursor-orb");

let activeFilter = "all";

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function renderAssets() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = arsenalAssets.filter((asset) => {
    const matchesFilter = activeFilter === "all" || asset.type === activeFilter;
    const haystack = `${asset.title} ${asset.type} ${asset.status} ${asset.description}`.toLowerCase();
    const matchesQuery = !query || haystack.includes(query);
    return matchesFilter && matchesQuery;
  });

  grid.innerHTML = filtered.map((asset) => `
    <article class="asset-card" style="--card-color: ${asset.color}" id="${slugify(asset.title)}">
      <div class="asset-meta">
        <span class="asset-type">${asset.type.replace("-", " ")}</span>
        <span class="asset-status">${asset.status}</span>
      </div>
      <h3>${asset.title}</h3>
      <p>${asset.description}</p>
      <button type="button" data-copy-prompt="${encodeURIComponent(asset.prompt)}">Copy launch prompt</button>
    </article>
  `).join("");

  if (!filtered.length) {
    grid.innerHTML = `
      <article class="asset-card" style="--card-color: #ff2bd6">
        <div class="asset-meta"><span class="asset-type">No match</span><span class="asset-status">Yet</span></div>
        <h3>The void found nothing.</h3>
        <p>Try a broader search. Even the machines need breadcrumbs.</p>
      </article>
    `;
  }

  bindCopyButtons();
}

function bindCopyButtons() {
  document.querySelectorAll("[data-copy-prompt]").forEach((button) => {
    button.addEventListener("click", async () => {
      const prompt = decodeURIComponent(button.dataset.copyPrompt);
      try {
        await navigator.clipboard.writeText(prompt);
        showToast("Launch prompt copied. The little robot is armed.");
      } catch {
        showToast(prompt);
      }
    });
  });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2400);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((chip) => chip.classList.remove("active"));
    button.classList.add("active");
    renderAssets();
  });
});

searchInput.addEventListener("input", renderAssets);

function renderCommandResults(query = "") {
  const normalized = query.toLowerCase();
  const results = arsenalAssets
    .filter((asset) => `${asset.title} ${asset.description} ${asset.type}`.toLowerCase().includes(normalized))
    .slice(0, 6);

  commandResults.innerHTML = results.map((asset) => `
    <a class="command-result" href="#${slugify(asset.title)}" data-command-link>
      <strong>${asset.title}</strong><br />
      <small>${asset.type} · ${asset.status}</small>
    </a>
  `).join("");

  document.querySelectorAll("[data-command-link]").forEach((link) => {
    link.addEventListener("click", () => commandMenu.close());
  });
}

openCommandButtons.forEach((button) => {
  button.addEventListener("click", () => {
    commandMenu.showModal();
    commandInput.focus();
    renderCommandResults();
  });
});

commandInput.addEventListener("input", () => renderCommandResults(commandInput.value));

document.addEventListener("keydown", (event) => {
  const isMacCommand = event.metaKey && event.key.toLowerCase() === "k";
  const isCtrlCommand = event.ctrlKey && event.key.toLowerCase() === "k";
  if (isMacCommand || isCtrlCommand) {
    event.preventDefault();
    commandMenu.showModal();
    commandInput.focus();
    renderCommandResults();
  }
});

document.querySelectorAll("[data-counter]").forEach((counter) => {
  const target = Number(counter.dataset.target);
  const suffix = target === 100 ? "%" : "+";
  let current = 0;
  const step = Math.max(1, Math.floor(target / 38));
  const tick = () => {
    current = Math.min(target, current + step);
    counter.textContent = `${current}${suffix}`;
    if (current < target) requestAnimationFrame(tick);
  };
  tick();
});

document.addEventListener("pointermove", (event) => {
  if (!cursorOrb) return;
  cursorOrb.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
});

const marquee = document.querySelector(".marquee");
if (marquee) {
  marquee.innerHTML += marquee.innerHTML;
}

year.textContent = new Date().getFullYear();
renderAssets();
