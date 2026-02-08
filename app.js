const STORAGE_KEY = "codex-training-v2";

const stacks = [
  {
    id: "next-supabase",
    title: "Next.js + Supabase",
    summary: "Most common for modern web apps. Great for auth + database. Easy Vercel deploy.",
    details: [
      "Best choice if you want the most tutorials and examples online.",
      "Works great with Vercel (one‑click deploy).",
      "Supabase provides login + database with minimal setup."
    ]
  },
  {
    id: "svelte-supabase",
    title: "SvelteKit + Supabase",
    summary: "Lean, fast UI with a simpler feel. Strong for beginners who want less boilerplate.",
    details: [
      "Smaller codebase and fewer files to manage.",
      "Great if you prefer a simple, clean UI approach.",
      "Supabase still handles login + database."
    ]
  },
  {
    id: "no-code-hybrid",
    title: "Minimal Code (HTML + Supabase)",
    summary: "Build with simple HTML and a few scripts. Best if you want almost no code edits.",
    details: [
      "Ideal if you want to copy/paste mostly.",
      "Good for very small apps and prototypes.",
      "Less scalable later, but fastest to get started."
    ]
  }
];

const modules = [
  {
    id: "module-1",
    title: "Orientation: Your App Builder OS",
    lessons: [
      {
        title: "Set your goal and define success",
        why: "A clear goal tells Codex exactly what you want, so it builds the right thing the first time.",
        where: [
          "In this course: use the prompt below.",
          "In your notes app: paste the final answer so you can refer back to it."
        ],
        steps: [
          "Copy the prompt below and paste it into Codex.",
          "Answer the questions Codex asks.",
          "Paste the final one‑sentence goal back into the notes app."
        ],
        checklist: ["One‑sentence goal written", "3 success criteria listed"],
        prompt: "Help me define the goal for a Gratitude Journal web app. Ask me 5 simple questions, then write a one‑sentence goal and 3 success criteria in plain English."
      },
      {
        title: "Learn the Codex workflow (Plan → Build → Verify → Deploy)",
        why: "You will re‑use the same 4‑step loop for every feature. It keeps you from getting lost.",
        where: [
          "In Codex: run the prompt and save the result.",
          "Inside this course: paste the 4 steps into your notes."
        ],
        steps: [
          "Copy the prompt below and ask Codex to explain the 4 steps.",
          "Save the response as your personal checklist.",
          "When you feel unsure, come back to this checklist."
        ],
        checklist: ["I can describe Plan/Build/Verify/Deploy", "I saved my checklist"],
        prompt: "Explain the Plan → Build → Verify → Deploy workflow in simple, beginner‑friendly terms for building web apps with Codex. Give me a short checklist I can reuse."
      },
      {
        title: "Create your app brief",
        why: "The brief is a tiny spec. It keeps Codex focused and makes future changes easier.",
        where: [
          "In Codex: generate the brief.",
          "In your notes: save the brief as a single page."
        ],
        steps: [
          "Copy the prompt below into Codex.",
          "Make sure it includes: name, target user, 3 core features, what it is not.",
          "Save the output as your app brief."
        ],
        checklist: ["App name chosen", "3 core features listed", "Non‑goals listed"],
        prompt: "Create a 1‑page app brief for a Gratitude Journal web app. Include: name, target user, 3 core features, 2 non‑goals, and a simple success metric. Keep it non‑technical."
      },
      {
        title: "Pick your stack",
        why: "Your stack is just your tool kit. We pick one and stick with it to keep things simple.",
        where: [
          "In this course: use the stack selector above.",
          "In Codex: confirm the choice."
        ],
        steps: [
          "Click a stack above.",
          "Use the prompt below to confirm the choice with Codex.",
          "Save the final decision in your notes."
        ],
        checklist: ["Stack selected", "I know why I chose it"],
        prompt: "I am building a Gratitude Journal web app and I want the simplest path to deployment. Compare Next.js + Supabase vs SvelteKit + Supabase vs a minimal HTML app. Recommend one for a beginner and explain why in plain English."
      },
      {
        title: "Create a GitHub repo and connect Vercel",
        why: "This gives you a safe, automatic deploy path and a backup of your work.",
        where: [
          "GitHub website: create a new repository.",
          "Vercel website: import the repo and deploy."
        ],
        steps: [
          "Open GitHub in your browser and click New repository.",
          "Name it gratitude‑journal.",
          "Open Vercel and click New Project → Import GitHub repo.",
          "Select gratitude‑journal and deploy."
        ],
        checklist: ["Repo created", "Vercel project created"],
        prompt: "Give me a beginner‑friendly checklist to create a GitHub repo and connect it to Vercel for deployment. Keep it short and step‑by‑step."
      }
    ]
  },
  {
    id: "module-2",
    title: "Your First Screen",
    lessons: [
      {
        title: "Generate a basic UI layout",
        why: "A simple UI gives you something you can see and improve quickly.",
        where: [
          "In Codex: ask it to generate the first screen.",
          "In your project folder: paste files it creates."
        ],
        steps: [
          "Use the prompt to ask Codex for a basic home screen.",
          "Copy the files Codex provides into your project.",
          "Open the page in your browser to see it."
        ],
        checklist: ["Home screen renders", "No errors in browser"],
        prompt: "Create a simple homepage UI for a Gratitude Journal web app. Keep it clean and mobile‑friendly. Provide files and tell me exactly where to paste them."
      },
      {
        title: "Understand files and folders",
        why: "Knowing where things live makes it less scary to change them.",
        where: [
          "In your project folder: open the file tree.",
          "In Codex: get a map of the folder structure."
        ],
        steps: [
          "Ask Codex to explain the folder structure for your chosen stack.",
          "Write down 3 important folders and what they do.",
          "Open each folder to see the files."
        ],
        checklist: ["I can name 3 key folders", "I know where UI files live"],
        prompt: "Explain the folder structure for a beginner using my stack. Tell me which folder holds the UI files, which holds API logic, and which holds configuration."
      },
      {
        title: "Edit a simple style",
        why: "Tiny visual changes build confidence and show the feedback loop.",
        where: [
          "In your code editor: open the main stylesheet.",
          "In the browser: refresh to see the change."
        ],
        steps: [
          "Ask Codex which file controls button colors.",
          "Change one color and refresh.",
          "If it breaks, undo the change."
        ],
        checklist: ["I changed one style", "I saw it update"],
        prompt: "Tell me the exact file and line to change if I want the primary button color to be teal. Give me a minimal diff I can apply."
      },
      {
        title: "Run the app locally",
        why: "Local testing is faster and safer before you deploy.",
        where: [
          "In your terminal: run the app.",
          "In your browser: open localhost."
        ],
        steps: [
          "Ask Codex for the exact command to run your stack locally.",
          "Run it and keep the terminal open.",
          "Open the localhost link in your browser."
        ],
        checklist: ["Local server running", "Page loads in browser"],
        prompt: "I am using [STACK]. Give me the exact commands to run the app locally. Assume I am a beginner and include what I should see."
      },
      {
        title: "Deploy a preview",
        why: "Previews let you share progress safely before it goes live.",
        where: [
          "In Vercel: trigger a preview deploy.",
          "In GitHub: push a change."
        ],
        steps: [
          "Make a tiny change (like the homepage title).",
          "Push to GitHub.",
          "Check the Vercel preview link."
        ],
        checklist: ["Preview link works", "Latest change visible"],
        prompt: "Give me a beginner step‑by‑step guide to trigger a Vercel preview deployment from GitHub."
      }
    ]
  },
  {
    id: "module-3",
    title: "Data Model + Storage",
    lessons: [
      {
        title: "Design the data model for gratitude entries",
        why: "The data model keeps your entries organized and searchable.",
        where: [
          "In Codex: generate the table fields.",
          "In Supabase: create the table."
        ],
        steps: [
          "Ask Codex for a simple table schema.",
          "Create the table in Supabase.",
          "Add 1 test entry."
        ],
        checklist: ["Entries table created", "Test entry added"],
        prompt: "Create a beginner‑friendly Supabase table schema for a Gratitude Journal. Include fields for title, body, mood, tags, created_at, user_id."
      },
      {
        title: "Create tables in Supabase",
        why: "This makes your app save data for real users.",
        where: [
          "Supabase dashboard: Table Editor.",
          "Supabase SQL editor: for policies later."
        ],
        steps: [
          "Open Supabase → Table Editor → New Table.",
          "Create the entries table using the schema.",
          "Save."
        ],
        checklist: ["Table exists in Supabase"],
        prompt: "Give me a simple checklist to create a new table in Supabase Table Editor."
      },
      {
        title: "Connect the app to Supabase",
        why: "The app needs to read and write data.",
        where: [
          "In your project: add Supabase keys as env vars.",
          "In code: initialize the client."
        ],
        steps: [
          "Ask Codex for the exact files to add Supabase env vars.",
          "Paste the keys in Vercel and local env.",
          "Add the Supabase client code."
        ],
        checklist: ["Supabase client initializes", "No secret keys in code"],
        prompt: "Give me beginner‑friendly steps to connect a web app to Supabase. Tell me exactly which env vars to set and where."
      },
      {
        title: "Create, read, update, delete",
        why: "These 4 actions make the app useful.",
        where: [
          "In your app code: add CRUD functions.",
          "In the UI: add buttons for save/edit/delete."
        ],
        steps: [
          "Ask Codex to implement CRUD for entries.",
          "Paste the code in the files it names.",
          "Test by creating and deleting an entry."
        ],
        checklist: ["Can create entry", "Can delete entry"],
        prompt: "Implement basic CRUD for entries in my Gratitude Journal app using Supabase. Tell me exactly which files to edit and what to paste."
      },
      {
        title: "Backup and export",
        why: "You should always be able to export your data.",
        where: [
          "Supabase dashboard: backups.",
          "In app: add export button."
        ],
        steps: [
          "Enable Supabase backups.",
          "Ask Codex for an export to CSV button.",
          "Test downloading a CSV."
        ],
        checklist: ["Backups enabled", "CSV export works"],
        prompt: "Add a simple Export to CSV feature for gratitude entries. Provide beginner‑friendly instructions."
      }
    ]
  },
  {
    id: "module-4",
    title: "Authentication + Privacy",
    lessons: [
      {
        title: "Choose auth (email, magic link)",
        why: "You need a simple, safe login method.",
        where: [
          "Supabase dashboard: Auth settings.",
          "In app: sign‑in UI."
        ],
        steps: [
          "Open Supabase Auth settings.",
          "Enable email + magic link.",
          "Ask Codex for a simple sign‑in screen."
        ],
        checklist: ["Magic link enabled", "Sign‑in UI exists"],
        prompt: "Show me how to add email magic link login with Supabase in a beginner‑friendly way."
      },
      {
        title: "Add sign-in + sign-out UI",
        why: "Users need to get in and out of their account clearly.",
        where: [
          "In app UI: header or menu.",
          "In code: auth helpers."
        ],
        steps: [
          "Ask Codex to add a sign‑in button and sign‑out button.",
          "Paste changes into the files it lists.",
          "Test logging in and out."
        ],
        checklist: ["Sign‑in button works", "Sign‑out button works"],
        prompt: "Add sign‑in and sign‑out UI to my app. Tell me exactly which files to edit and how to test."
      },
      {
        title: "Row level security policies",
        why: "This prevents users from seeing each other’s data.",
        where: [
          "Supabase SQL editor.",
          "Supabase Auth settings."
        ],
        steps: [
          "Enable RLS on the entries table.",
          "Add policy: user can only read/write their own entries.",
          "Test with two accounts."
        ],
        checklist: ["RLS enabled", "Policy created"],
        prompt: "Write the Supabase RLS policies for an entries table so users can only access their own rows."
      },
      {
        title: "Protect API keys",
        why: "Keys in code can leak and expose data.",
        where: [
          "Local env file.",
          "Vercel environment settings."
        ],
        steps: [
          "Move keys into env vars.",
          "Confirm no keys are in GitHub.",
          "Redeploy."
        ],
        checklist: ["Keys are in env vars", "No keys in repo"],
        prompt: "Teach me how to store Supabase keys safely using environment variables in my stack."
      },
      {
        title: "Privacy check",
        why: "Users need to trust the app.",
        where: [
          "In app: create a privacy page.",
          "In your notes: define data retention."
        ],
        steps: [
          "Ask Codex to draft a short privacy policy page.",
          "Add it to the app and link it in the footer.",
          "Review it for accuracy."
        ],
        checklist: ["Privacy page added", "Footer link exists"],
        prompt: "Create a simple privacy policy for a personal Gratitude Journal app using Supabase. Keep it short and plain English."
      }
    ]
  },
  {
    id: "module-5",
    title: "Product Polish",
    lessons: [
      {
        title: "Empty states and loading",
        why: "A blank screen feels broken. Empty states teach users what to do.",
        where: [
          "In UI components for the entries list."
        ],
        steps: [
          "Ask Codex to add an empty state message.",
          "Add a loading spinner or message.",
          "Test with no entries."
        ],
        checklist: ["Empty state visible", "Loading state visible"],
        prompt: "Add empty and loading states to the gratitude entries list. Keep it simple."
      },
      {
        title: "Error handling",
        why: "Errors happen. You want users to know what to do next.",
        where: [
          "In app UI near forms."
        ],
        steps: [
          "Ask Codex to add error messages on failed save.",
          "Test by disconnecting the internet.",
          "Make sure the message is friendly."
        ],
        checklist: ["Error message shows", "Message is clear"],
        prompt: "Add simple error handling to the save entry flow, with a friendly message."
      },
      {
        title: "Mobile responsiveness",
        why: "Most users will open this on their phone.",
        where: [
          "In CSS styles."
        ],
        steps: [
          "Ask Codex to check the layout on mobile.",
          "Apply the CSS changes it suggests.",
          "Test on your phone or browser mobile view."
        ],
        checklist: ["Layout works on mobile"],
        prompt: "Make my Gratitude Journal UI responsive on mobile. Show me the CSS changes."
      },
      {
        title: "Analytics basics",
        why: "You want to know if people are using the app.",
        where: [
          "In Vercel: analytics settings.",
          "In app: optional tracking."
        ],
        steps: [
          "Enable Vercel Analytics.",
          "Ask Codex if any code changes are required.",
          "Verify you can see page views."
        ],
        checklist: ["Analytics enabled", "I can see page views"],
        prompt: "Explain how to enable Vercel Analytics for a beginner and whether I need any code changes."
      },
      {
        title: "Create your app icon",
        why: "A simple icon makes the app feel real.",
        where: [
          "In your image tool or Canva.",
          "In app: replace the favicon." 
        ],
        steps: [
          "Create a square icon (512x512).",
          "Ask Codex where to place the favicon files.",
          "Replace the default icon."
        ],
        checklist: ["Icon created", "Favicon updated"],
        prompt: "Tell me how to replace the favicon in my stack. Give beginner steps."
      }
    ]
  },
  {
    id: "module-6",
    title: "Resiliency + Operations",
    lessons: [
      {
        title: "Uptime plan",
        why: "You need to know what happens if the app goes down.",
        where: ["In your notes"] ,
        steps: [
          "Ask Codex for a simple uptime plan.",
          "Save it as a checklist."
        ],
        checklist: ["Uptime plan saved"],
        prompt: "Create a simple uptime plan for a small web app using Vercel + Supabase."
      },
      {
        title: "Data backups",
        why: "Your entries are valuable and must be safe.",
        where: ["Supabase dashboard"] ,
        steps: [
          "Enable backups in Supabase.",
          "Confirm the retention settings."
        ],
        checklist: ["Backups enabled"],
        prompt: "Explain how to enable backups in Supabase for a beginner."
      },
      {
        title: "Rate limiting and abuse",
        why: "Protect your app from spam.",
        where: ["Supabase or your API layer"] ,
        steps: [
          "Ask Codex about rate limiting options for your stack.",
          "Pick the easiest option and enable it."
        ],
        checklist: ["Rate limiting enabled"],
        prompt: "What is the easiest way to add basic rate limiting for a small Supabase web app?"
      },
      {
        title: "Incident checklist",
        why: "When something breaks, you need steps to fix it fast.",
        where: ["In your notes"] ,
        steps: [
          "Ask Codex to draft a one‑page incident checklist.",
          "Save it."
        ],
        checklist: ["Incident checklist saved"],
        prompt: "Create a one‑page incident checklist for a beginner running a small web app."
      },
      {
        title: "Monitoring basics",
        why: "Monitoring tells you when something fails.",
        where: ["Vercel and Supabase dashboards"] ,
        steps: [
          "Enable basic uptime monitoring in Vercel.",
          "Ask Codex which free tools to use for alerts."
        ],
        checklist: ["Monitoring enabled"],
        prompt: "Explain the simplest monitoring setup for a Vercel + Supabase app for a beginner."
      }
    ]
  },
  {
    id: "module-7",
    title: "Launch",
    lessons: [
      {
        title: "Domain + DNS",
        why: "A real domain makes the app feel official.",
        where: ["Your domain registrar", "Vercel dashboard"],
        steps: [
          "Buy a domain (if you don’t have one).",
          "Connect the domain to Vercel.",
          "Verify DNS is correct."
        ],
        checklist: ["Domain connected"],
        prompt: "Give me a beginner‑friendly guide to connect a custom domain to a Vercel app."
      },
      {
        title: "Deploy to production",
        why: "This makes the app live for real users.",
        where: ["Vercel dashboard"],
        steps: [
          "Promote your latest preview to production.",
          "Verify the live link works."
        ],
        checklist: ["Production deploy live"],
        prompt: "Explain how to promote a Vercel preview deploy to production."
      },
      {
        title: "Post-launch checklist",
        why: "A few checks prevent embarrassing bugs.",
        where: ["In your notes"] ,
        steps: [
          "Ask Codex for a post‑launch checklist.",
          "Run each check."
        ],
        checklist: ["Post‑launch checks done"],
        prompt: "Create a short post‑launch checklist for a beginner running a small web app."
      },
      {
        title: "Feedback loop",
        why: "Real users tell you what to build next.",
        where: ["In your app UI"] ,
        steps: [
          "Add a feedback button.",
          "Ask Codex for a simple feedback form."
        ],
        checklist: ["Feedback button added"],
        prompt: "Add a simple feedback button and form to my Gratitude Journal app."
      },
      {
        title: "Plan v2",
        why: "A launch is a starting point, not the end.",
        where: ["In your notes"] ,
        steps: [
          "Ask Codex to suggest 3 next features.",
          "Pick one for version 2."
        ],
        checklist: ["Version 2 idea chosen"],
        prompt: "Suggest 3 simple version‑2 features for a Gratitude Journal app."
      }
    ]
  }
];

const capstone = [
  {
    title: "App Scope",
    steps: [
      "One-sentence promise: 'A daily gratitude log that feels calm and easy.'",
      "Core features: create entry, list entries, edit, delete, tag mood.",
      "Nice-to-have: reminders, export to CSV, share entry."
    ]
  },
  {
    title: "UI Pages",
    steps: [
      "Landing page with value and sign-in",
      "Journal dashboard with entries",
      "Entry editor page",
      "Settings page",
      "Privacy page"
    ]
  },
  {
    title: "Database",
    steps: [
      "Table: entries (id, user_id, created_at, updated_at, title, body, mood, tags)",
      "Table: profiles (user_id, display_name, reminder_time)",
      "Indexes on user_id + created_at"
    ]
  },
  {
    title: "Milestones",
    steps: [
      "M1: UI + local storage",
      "M2: Supabase wired",
      "M3: Auth + RLS policies",
      "M4: Vercel deploy",
      "M5: Polishing + launch"
    ]
  }
];

const safetyChecklist = [
  "Use environment variables for keys",
  "Enable Supabase Row Level Security",
  "Create a data export plan",
  "Add a privacy policy page",
  "Set rate limits for write endpoints",
  "Use backups or Supabase PITR",
  "Handle errors without exposing secrets",
  "Add basic monitoring (uptime + error alerts)"
];

const deployRunbook = [
  {
    title: "Prepare",
    steps: [
      "Create a GitHub repo",
      "Add README with setup steps",
      "Store secrets in Vercel env vars",
      "Confirm build works locally"
    ]
  },
  {
    title: "Deploy",
    steps: [
      "Connect repo to Vercel",
      "Set production environment variables",
      "Deploy preview first",
      "Run a smoke test"
    ]
  },
  {
    title: "Launch",
    steps: [
      "Add a custom domain",
      "Set analytics",
      "Announce to a few testers",
      "Collect feedback"
    ]
  }
];

const workflowChecklist = [
  {
    title: "Plan",
    description: "Write the goal and success criteria before you build.",
    steps: [
      "One-sentence goal",
      "3 success criteria",
      "Any constraints (privacy, budget, timeline)"
    ]
  },
  {
    title: "Build",
    description: "Ask Codex for exact steps and files.",
    steps: [
      "Ask for step-by-step instructions",
      "Ask for exact files to change",
      "Copy/paste with minimal edits"
    ]
  },
  {
    title: "Verify",
    description: "Check that it works the way you wanted.",
    steps: [
      "Open the app and test the change",
      "Look for errors or broken UI",
      "Confirm it matches your goal"
    ]
  },
  {
    title: "Deploy",
    description: "Share it safely so the live app updates.",
    steps: [
      "Push changes to GitHub",
      "Check the Vercel preview",
      "Confirm production is updated"
    ]
  }
];

const state = {
  selectedStack: "next-supabase",
  completedLessons: {},
  started: false
};

const ui = {
  stackGrid: document.getElementById("stackGrid"),
  moduleList: document.getElementById("moduleList"),
  capstone: document.getElementById("capstone"),
  safetyChecklist: document.getElementById("safetyChecklist"),
  deployRunbook: document.getElementById("deployRunbook"),
  workflowChecklist: document.getElementById("workflowChecklist"),
  progressLabel: document.getElementById("progressLabel"),
  startBtn: document.getElementById("startBtn"),
  resumeBtn: document.getElementById("resumeBtn"),
  saveBtn: document.getElementById("saveBtn"),
  resetBtn: document.getElementById("resetBtn"),
  generatePrompt: document.getElementById("generatePrompt"),
  copyPrompt: document.getElementById("copyPrompt"),
  promptOutput: document.getElementById("promptOutput"),
  askGoal: document.getElementById("askGoal"),
  askContext: document.getElementById("askContext"),
  askConstraints: document.getElementById("askConstraints"),
  modal: document.getElementById("lessonModal"),
  modalModule: document.getElementById("modalModule"),
  modalTitle: document.getElementById("modalTitle"),
  modalWhy: document.getElementById("modalWhy"),
  modalWhere: document.getElementById("modalWhere"),
  modalSteps: document.getElementById("modalSteps"),
  modalPrompt: document.getElementById("modalPrompt"),
  modalChecklist: document.getElementById("modalChecklist"),
  copyLessonPrompt: document.getElementById("copyLessonPrompt"),
  closeModal: document.getElementById("closeModal"),
  markDone: document.getElementById("markDone")
};

let activeLesson = null;

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    const parsed = JSON.parse(saved);
    Object.assign(state, parsed);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function setStack(id) {
  state.selectedStack = id;
  renderStacks();
  saveState();
}

function renderStacks() {
  ui.stackGrid.innerHTML = "";
  stacks.forEach((stack) => {
    const card = document.createElement("div");
    card.className = `stack-card ${state.selectedStack === stack.id ? "selected" : ""}`;
    card.innerHTML = `
      <h3>${stack.title}</h3>
      <p>${stack.summary}</p>
      <div class="helper">${stack.details.join(" ")}</div>
      <button class="ghost">Use this stack</button>
    `;
    card.querySelector("button").addEventListener("click", () => setStack(stack.id));
    ui.stackGrid.appendChild(card);
  });
}

function lessonKey(moduleId, index) {
  return `${moduleId}-${index}`;
}

function renderModules() {
  ui.moduleList.innerHTML = "";
  modules.forEach((module) => {
    const wrapper = document.createElement("div");
    wrapper.className = "module";

    const lessonItems = module.lessons
      .map((lesson, index) => {
        const key = lessonKey(module.id, index);
        const checked = state.completedLessons[key] ? "checked" : "";
        return `
          <div class="lesson-card">
            <div class="lesson-row">
              <label class="lesson-title">
                <input type="checkbox" data-key="${key}" ${checked} />
                ${lesson.title}
              </label>
              <div class="lesson-actions">
                <button class="ghost" data-action="open" data-module="${module.id}" data-index="${index}">Show me how</button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    wrapper.innerHTML = `
      <div class="module-header">
        <div>
          <h3 class="module-title">${module.title}</h3>
          <div class="helper">${module.lessons.length} lessons</div>
        </div>
        <div class="module-actions">
          <button class="ghost" data-action="mark-all" data-module="${module.id}">Mark complete</button>
          <button class="ghost" data-action="clear-all" data-module="${module.id}">Clear</button>
        </div>
      </div>
      ${lessonItems}
    `;

    ui.moduleList.appendChild(wrapper);
  });

  ui.moduleList.querySelectorAll("input[type='checkbox']").forEach((input) => {
    input.addEventListener("change", (event) => {
      const key = event.target.dataset.key;
      state.completedLessons[key] = event.target.checked;
      updateProgress();
      saveState();
    });
  });

  ui.moduleList.querySelectorAll("button[data-action]").forEach((button) => {
    const action = button.dataset.action;
    if (action === "open") {
      button.addEventListener("click", () => {
        openLesson(button.dataset.module, Number(button.dataset.index));
      });
      return;
    }

    button.addEventListener("click", () => {
      const moduleId = button.dataset.module;
      const module = modules.find((m) => m.id === moduleId);
      if (!module) return;
      module.lessons.forEach((_, index) => {
        const key = lessonKey(moduleId, index);
        state.completedLessons[key] = action === "mark-all";
      });
      renderModules();
      updateProgress();
      saveState();
    });
  });
}

function renderCapstone() {
  ui.capstone.innerHTML = "";
  capstone.forEach((section) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h4>${section.title}</h4>
      <ul>
        ${section.steps.map((step) => `<li>${step}</li>`).join("")}
      </ul>
    `;
    ui.capstone.appendChild(card);
  });
}

function renderChecklist() {
  ui.safetyChecklist.innerHTML = "";
  safetyChecklist.forEach((item) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<label class="lesson-title"><input type="checkbox" /> ${item}</label>`;
    ui.safetyChecklist.appendChild(card);
  });
}

function renderRunbook() {
  ui.deployRunbook.innerHTML = "";
  deployRunbook.forEach((section) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h4>${section.title}</h4>
      <ol>
        ${section.steps.map((step) => `<li>${step}</li>`).join("")}
      </ol>
    `;
    ui.deployRunbook.appendChild(card);
  });
}

function renderWorkflow() {
  if (!ui.workflowChecklist) return;
  ui.workflowChecklist.innerHTML = "";
  workflowChecklist.forEach((item) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h4>${item.title}</h4>
      <p class="helper">${item.description}</p>
      <ul>
        ${item.steps.map((step) => `<li>${step}</li>`).join("")}
      </ul>
    `;
    ui.workflowChecklist.appendChild(card);
  });
}

function updateProgress() {
  const totalLessons = modules.reduce((sum, module) => sum + module.lessons.length, 0);
  const completed = Object.values(state.completedLessons).filter(Boolean).length;
  const percent = Math.round((completed / totalLessons) * 100);
  ui.progressLabel.textContent = `${percent}% complete`;
}

function generatePrompt() {
  const goal = ui.askGoal.value.trim() || "Describe the goal";
  const context = ui.askContext.value.trim() || "No extra context yet";
  const constraints = ui.askConstraints.value.trim() || "No special constraints";

  const prompt = `You are Codex. Help me complete a step in my app-building course.\n\nGoal:\n- ${goal}\n\nContext:\n- Stack: ${state.selectedStack}\n- ${context}\n\nConstraints:\n- ${constraints}\n\nDeliverables:\n- Clear step-by-step actions\n- Any code snippets needed\n- A short verification checklist\n\nSafety:\n- Protect secrets and privacy\n- Explain what files you change\n- Prefer minimal code edits if possible`;

  ui.promptOutput.textContent = prompt;
}

function copyPrompt() {
  if (!ui.promptOutput.textContent) return;
  navigator.clipboard.writeText(ui.promptOutput.textContent);
  ui.copyPrompt.textContent = "Copied";
  setTimeout(() => (ui.copyPrompt.textContent = "Copy Prompt"), 1200);
}

function openLesson(moduleId, index) {
  const module = modules.find((m) => m.id === moduleId);
  if (!module) return;
  const lesson = module.lessons[index];
  if (!lesson) return;

  activeLesson = { moduleId, index };
  ui.modalModule.textContent = module.title;
  ui.modalTitle.textContent = lesson.title;
  ui.modalWhy.textContent = lesson.why;

  ui.modalWhere.innerHTML = lesson.where.map((item) => `<li>${item}</li>`).join("");
  ui.modalSteps.innerHTML = lesson.steps.map((item) => `<li>${item}</li>`).join("");
  ui.modalPrompt.textContent = lesson.prompt;
  ui.modalChecklist.innerHTML = lesson.checklist
    .map((item) => `<label class="lesson-title"><input type="checkbox" /> ${item}</label>`)
    .join("");

  ui.modal.setAttribute("aria-hidden", "false");
}

function closeLesson() {
  ui.modal.setAttribute("aria-hidden", "true");
}

function markLessonDone() {
  if (!activeLesson) return;
  const key = lessonKey(activeLesson.moduleId, activeLesson.index);
  state.completedLessons[key] = true;
  saveState();
  renderModules();
  updateProgress();
  closeLesson();
}

function copyLessonPrompt() {
  if (!ui.modalPrompt.textContent) return;
  navigator.clipboard.writeText(ui.modalPrompt.textContent);
  ui.copyLessonPrompt.textContent = "Copied";
  setTimeout(() => (ui.copyLessonPrompt.textContent = "Copy this prompt"), 1200);
}

function startCourse() {
  state.started = true;
  saveState();
  window.scrollTo({ top: document.querySelector("main").offsetTop - 20, behavior: "smooth" });
}

function resetCourse() {
  localStorage.removeItem(STORAGE_KEY);
  Object.assign(state, { selectedStack: "next-supabase", completedLessons: {}, started: false });
  init();
}

function init() {
  loadState();
  renderStacks();
  renderModules();
  renderCapstone();
  renderChecklist();
  renderRunbook();
  renderWorkflow();
  updateProgress();
}

ui.startBtn.addEventListener("click", startCourse);
ui.resumeBtn.addEventListener("click", startCourse);
ui.saveBtn.addEventListener("click", saveState);
ui.resetBtn.addEventListener("click", resetCourse);
ui.generatePrompt.addEventListener("click", generatePrompt);
ui.copyPrompt.addEventListener("click", copyPrompt);
ui.closeModal.addEventListener("click", closeLesson);
ui.markDone.addEventListener("click", markLessonDone);
ui.copyLessonPrompt.addEventListener("click", copyLessonPrompt);
ui.modal.addEventListener("click", (event) => {
  if (event.target === ui.modal) {
    closeLesson();
  }
});

init();
