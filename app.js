// Prompts Database
const prompts = [
    {
        id: 1,
        title: "Expert Code Reviewer",
        category: "coding",
        text: "Act as a senior software engineer reviewing code. Analyze the following code for: 1) Security vulnerabilities, 2) Performance issues, 3) Best practices violations, 4) Potential bugs. Provide specific line-by-line feedback with improvement suggestions."
    },
    {
        id: 2,
        title: "SEO Blog Post Writer",
        category: "writing",
        text: "Write a comprehensive, SEO-optimized blog post about [TOPIC]. Include: 1) Compelling headline with target keyword, 2) Meta description (155 chars), 3) Introduction with hook, 4) 5-7 H2 subheadings, 5) Conclusion with CTA. Tone: professional yet conversational. Target word count: 1500-2000 words."
    },
    {
        id: 3,
        title: "Product Launch Email Sequence",
        category: "marketing",
        text: "Create a 5-email product launch sequence for [PRODUCT]. Email 1: Teaser (3 days before), Email 2: Benefits reveal (2 days before), Email 3: Launch announcement (launch day), Email 4: Social proof + testimonials (day 2), Email 5: Last chance + urgency (day 5). Include subject lines and CTAs."
    },
    {
        id: 4,
        title: "Business Model Canvas Generator",
        category: "business",
        text: "Help me create a Business Model Canvas for [BUSINESS IDEA]. Break down: 1) Customer Segments, 2) Value Propositions, 3) Channels, 4) Customer Relationships, 5) Revenue Streams, 6) Key Resources, 7) Key Activities, 8) Key Partnerships, 9) Cost Structure. Provide 3-4 bullet points for each section."
    },
    {
        id: 5,
        title: "Explain Like I'm 5 (ELI5)",
        category: "learning",
        text: "Explain [COMPLEX TOPIC] as if I'm 5 years old. Use: 1) Simple everyday language, 2) Relatable analogies, 3) No jargon, 4) Short sentences, 5) Fun examples. Then provide a slightly more detailed explanation for a 12-year-old, and finally an adult-level summary."
    },
    {
        id: 6,
        title: "Landing Page Copy Formula",
        category: "marketing",
        text: "Write high-converting landing page copy for [PRODUCT/SERVICE] using the AIDA framework: 1) Attention: Powerful headline that hooks, 2) Interest: Subheadline explaining the benefit, 3) Desire: 3 key features + emotional triggers, 4) Action: Clear CTA with urgency. Include social proof section and FAQ."
    },
    {
        id: 7,
        title: "Debug Code Assistant",
        category: "coding",
        text: "I'm getting this error: [PASTE ERROR]. Here's my code: [PASTE CODE]. Please: 1) Identify the root cause, 2) Explain why it's happening in simple terms, 3) Provide the corrected code with comments, 4) Suggest how to prevent similar issues in the future."
    },
    {
        id: 8,
        title: "LinkedIn Thought Leader Post",
        category: "writing",
        text: "Write a viral LinkedIn post about [TOPIC] that positions me as a thought leader. Structure: 1) Hook (controversial or surprising statement), 2) Personal story or case study, 3) Key insight or lesson, 4) Actionable takeaway, 5) Question to drive engagement. Use short paragraphs and line breaks for readability. Max 1300 characters."
    },
    {
        id: 9,
        title: "Competitive Analysis Framework",
        category: "business",
        text: "Analyze my competitors in [INDUSTRY/NICHE]. For each competitor, evaluate: 1) Unique value proposition, 2) Pricing strategy, 3) Marketing channels, 4) Strengths, 5) Weaknesses, 6) Market positioning. Then identify gaps and opportunities where I can differentiate."
    },
    {
        id: 10,
        title: "Learning Path Creator",
        category: "learning",
        text: "Create a 30-day learning roadmap for mastering [SKILL]. Break it down by week: Week 1 (Fundamentals), Week 2 (Core Concepts), Week 3 (Practical Projects), Week 4 (Advanced Topics). For each day, specify: 1) Topics to study, 2) Resources (free preferred), 3) Exercises/practice, 4) Time commitment."
    },
    {
        id: 11,
        title: "Cold Email That Converts",
        category: "marketing",
        text: "Write a cold email to [TARGET AUDIENCE] offering [PRODUCT/SERVICE]. Follow this structure: 1) Personalized opening (show you've researched them), 2) Quick credibility builder, 3) Specific pain point you solve, 4) Clear value proposition (numbers if possible), 5) Low-friction CTA (not asking for sale). Keep under 100 words."
    },
    {
        id: 12,
        title: "API Documentation Generator",
        category: "coding",
        text: "Generate comprehensive API documentation for this endpoint: [PASTE CODE/ENDPOINT]. Include: 1) Endpoint description, 2) HTTP method, 3) Request parameters (with types and required/optional), 4) Request example (with curl and JavaScript), 5) Response format, 6) Response example (success and error), 7) Error codes."
    },
    {
        id: 13,
        title: "Storytelling Framework",
        category: "writing",
        text: "Help me craft a compelling story about [TOPIC] using the Hero's Journey framework: 1) Ordinary World (setup), 2) Call to Adventure (problem), 3) Challenges & Trials (obstacles), 4) Transformation (solution), 5) Return with Knowledge (lesson). Make it emotionally engaging with vivid details."
    },
    {
        id: 14,
        title: "Pricing Strategy Advisor",
        category: "business",
        text: "Help me develop a pricing strategy for [PRODUCT/SERVICE]. Consider: 1) Cost-plus pricing analysis, 2) Value-based pricing (what customers would pay), 3) Competitive pricing comparison, 4) Psychological pricing tactics, 5) Tiered pricing options (Good/Better/Best). Recommend the optimal strategy with justification."
    },
    {
        id: 15,
        title: "Study Notes Summarizer",
        category: "learning",
        text: "Convert these study materials into concise, memorizable notes: [PASTE CONTENT]. Create: 1) Key concepts summary (bullet points), 2) Important definitions, 3) Mnemonic devices for complex ideas, 4) Practice questions (5-10), 5) One-page visual summary/mind map structure."
    }
];

let currentFilter = 'all';
let currentSearch = '';

// DOM Elements
const searchInput = document.getElementById('searchInput');
const promptsContainer = document.getElementById('promptsContainer');
const filterButtons = document.querySelectorAll('.filter-btn');
const copyNotification = document.getElementById('copyNotification');

// Initialize
renderPrompts();

// Event Listeners
searchInput.addEventListener('input', (e) => {
    currentSearch = e.target.value.toLowerCase();
    renderPrompts();
});

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.category;
        renderPrompts();
    });
});

// Functions
function renderPrompts() {
    const filtered = prompts.filter(prompt => {
        const matchesCategory = currentFilter === 'all' || prompt.category === currentFilter;
        const matchesSearch = prompt.title.toLowerCase().includes(currentSearch) ||
                            prompt.text.toLowerCase().includes(currentSearch) ||
                            prompt.category.toLowerCase().includes(currentSearch);
        return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
        promptsContainer.innerHTML = '<p style="text-align:center;color:white;font-size:1.2em;padding:40px;">No prompts found. Try a different search or filter.</p>';
        return;
    }

    promptsContainer.innerHTML = filtered.map(prompt => `
        <div class="prompt-card">
            <span class="prompt-category">${prompt.category}</span>
            <h3>${prompt.title}</h3>
            <p class="prompt-text">${prompt.text}</p>
            <button class="copy-btn" onclick="copyPrompt(${prompt.id})">
                📋 Copy Prompt
            </button>
        </div>
    `).join('');
}

function copyPrompt(id) {
    const prompt = prompts.find(p => p.id === id);
    navigator.clipboard.writeText(prompt.text).then(() => {
        showNotification();
    });
}

function showNotification() {
    copyNotification.classList.add('show');
    setTimeout(() => {
        copyNotification.classList.remove('show');
    }, 2000);
}
