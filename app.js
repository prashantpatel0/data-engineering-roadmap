const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const STORAGE_KEY = "prashant-roadmap-progress-v1";

const phase1Weeks = [
  {
    title: "Self-audit",
    days: [
      ["Take a timed SQL practice test", "Mark every question you got wrong"],
      ["Take a timed Python problem set", "Mark every miss"],
      ["Create the GitHub repo, learning log, and Python environment", "Solve 3 easy SQL problems"],
      ["Study your SQL mistakes", "Solve 5 similar problems"],
      ["Study your Python mistakes", "Solve 3 similar problems"],
      ["List your 3 weakest areas", "Write which resources you will use for each"],
      ["Review the week", "Read week 2's lines"]
    ]
  },
  {
    title: "Joins and aggregations",
    days: [
      ["Inner, left, and full joins", "5 join problems"],
      ["GROUP BY and HAVING", "5 problems"],
      ["Self joins and anti-joins", "5 problems"],
      ["NULLs, CASE, and date functions", "5 problems"],
      ["Load a public dataset into Postgres", "Write 5 analysis queries on it"],
      ["10 mixed problems, timed", "Continue the timed set"],
      ["Redo mistakes", "Update log, preview week 3"]
    ]
  },
  {
    title: "Window functions",
    days: [
      ["ROW_NUMBER, RANK, DENSE_RANK", "5 problems"],
      ["LAG and LEAD", "5 problems"],
      ["Running totals and moving averages", "5 problems"],
      ["PARTITION BY and frame clauses", "5 problems"],
      ["Apply window functions to your dataset", "Write 5 queries"],
      ["10 mixed problems, timed", "Continue the timed set"],
      ["Redo mistakes", "Update log, preview week 4"]
    ]
  },
  {
    title: "CTEs and recursion",
    days: [
      ["CTEs", "5 problems"],
      ["Subqueries versus CTEs, correlated subqueries", "5 problems"],
      ["Recursive CTEs", "5 problems"],
      ["Set operations and pivoting", "5 problems"],
      ["Rewrite your week 2–3 queries using CTEs", "5 problems"],
      ["10 mixed problems, timed", "Continue the timed set"],
      ["Redo mistakes", "Update log, preview week 5"]
    ]
  },
  {
    title: "Query optimization",
    days: [
      ["Learn to read EXPLAIN output", "Explain 3 of your queries"],
      ["How indexes work", "Add an index and compare timings"],
      ["Table partitioning", "Partition a table and compare"],
      ["Common slow-query patterns", "Rewrite 3 slow queries"],
      ["Benchmark before and after for all changes", "Write the results in your log"],
      ["10 mixed SQL problems, timed", "Continue the timed set"],
      ["Redo mistakes", "Write a one-page SQL cheat sheet"]
    ]
  },
  {
    title: "Clean, tested Python",
    days: [
      ["Type hints and project structure", "Refactor an old script"],
      ["pytest basics", "Write 5 tests"],
      ["Fixtures and mocking", "Test one ETL function"],
      ["Logging and error handling", "Add both to your script"],
      ["Build a small data-cleaning script", "3 coding problems"],
      ["Set up a CI workflow (GitHub Actions)", "Run tests on every push"],
      ["Review", "Update log, preview week 7"]
    ]
  },
  {
    title: "Arrays, strings, hash maps",
    days: [
      ["Two pointers", "3 problems"],
      ["Sliding window", "3 problems"],
      ["Hash maps and sets", "3 problems"],
      ["String manipulation", "3 problems"],
      ["Stacks and queues", "3 problems"],
      ["4 mixed problems, timed", "Continue the timed set"],
      ["Redo mistakes", "Update log"]
    ]
  },
  {
    title: "Trees, graphs, heaps",
    days: [
      ["Binary trees", "3 problems"],
      ["BFS and DFS", "3 problems"],
      ["Graphs and topological sort", "3 problems"],
      ["Heaps and sorting", "3 problems"],
      ["Recursion and backtracking basics", "3 problems"],
      ["4 mixed problems, timed", "Continue the timed set"],
      ["Redo mistakes", "Update log"]
    ]
  },
  {
    title: "Mini ETL package",
    days: [
      ["Design the package structure", "Write a short design note"],
      ["Extract module", "Tests for it"],
      ["Transform module", "Tests for it"],
      ["Load module", "Tests for it"],
      ["Command-line interface and config file", "Add logging"],
      ["CI and README", "3 coding problems"],
      ["Review the package", "Update log, preview week 10"]
    ]
  },
  {
    title: "Data-intensive systems: chapters 1–3",
    days: [
      ["Read chapter 1", "3 SQL or coding problems"],
      ["Read chapter 2", "3 SQL or coding problems"],
      ["Read the first half of chapter 3", "3 SQL or coding problems"],
      ["Read the second half of chapter 3", "3 SQL or coding problems"],
      ["Write a one-page summary", "3 SQL or coding problems"],
      ["Re-read your weakest section", "4 mixed problems"],
      ["Review", "Update log"]
    ]
  },
  {
    title: "Data-intensive systems: chapters 4–5",
    days: [
      ["Read chapter 4", "3 SQL or coding problems"],
      ["Read the first half of chapter 5", "3 SQL or coding problems"],
      ["Read the second half of chapter 5", "3 SQL or coding problems"],
      ["Explain replication in your own words", "3 SQL or coding problems"],
      ["Write a one-page summary", "3 SQL or coding problems"],
      ["Re-read your weakest section", "4 mixed problems"],
      ["Review", "Update log"]
    ]
  },
  {
    title: "Data-intensive systems: chapters 6–7",
    days: [
      ["Read chapter 6", "3 SQL or coding problems"],
      ["Read the first half of chapter 7", "3 SQL or coding problems"],
      ["Read the second half of chapter 7", "3 SQL or coding problems"],
      ["Explain partitioning and transactions", "3 SQL or coding problems"],
      ["Write a one-page summary", "3 SQL or coding problems"],
      ["Re-read your weakest section", "4 mixed problems"],
      ["Review", "Update log"]
    ]
  },
  {
    title: "Data-intensive systems: chapters 8–9",
    days: [
      ["Read chapter 8", "3 SQL or coding problems"],
      ["Read the first half of chapter 9", "3 SQL or coding problems"],
      ["Read the second half of chapter 9", "3 SQL or coding problems"],
      ["Explain consistency models", "3 SQL or coding problems"],
      ["Write a one-page summary", "3 SQL or coding problems"],
      ["Re-read your weakest section", "4 mixed problems"],
      ["Review", "Update log"]
    ]
  },
  {
    title: "Data-intensive systems: chapters 10–12",
    days: [
      ["Read chapter 10", "3 SQL or coding problems"],
      ["Read chapter 11", "3 SQL or coding problems"],
      ["Read chapter 12", "3 SQL or coding problems"],
      ["Sketch a pipeline design for a real use case", "3 SQL or coding problems"],
      ["Redraw it from memory", "3 SQL or coding problems"],
      ["Explain the design out loud as if in an interview", "Continue the explanation"],
      ["Review", "Update log"]
    ]
  },
  {
    title: "Spark basics",
    days: [
      ["Install PySpark and run hello world", "3 DataFrame exercises"],
      ["DataFrame API", "5 exercises"],
      ["Transformations versus actions", "5 exercises"],
      ["groupBy and joins", "5 exercises"],
      ["Spark SQL", "Redo your SQL queries in Spark"],
      ["Analyze a 1 GB dataset", "Continue the analysis"],
      ["Review", "Update log"]
    ]
  },
  {
    title: "How Spark runs",
    days: [
      ["Partitions", "Experiment with repartition"],
      ["Shuffles", "Spot shuffles in a job"],
      ["Broadcast joins", "Compare join types"],
      ["Data skew", "Create and fix a skewed job"],
      ["Caching and persistence", "Measure the effect"],
      ["Write up your experiments", "Continue the write-up"],
      ["Review", "Update log"]
    ]
  },
  {
    title: "Spark UI and tuning",
    days: [
      ["Learn the Spark UI tabs", "Inspect a job"],
      ["Find stages and tasks that are slow", "Practice on 2 jobs"],
      ["Memory and executor settings", "Test 3 configurations"],
      ["File formats and partition pruning", "Compare CSV and Parquet"],
      ["Tune a deliberately slow job", "Record before and after"],
      ["Repeat on a new slow job", "Continue the tuning"],
      ["Review", "Update log"]
    ]
  },
  {
    title: "Big dataset project",
    days: [
      ["Pick a 10 GB+ public dataset", "Plan the pipeline"],
      ["Ingest to Parquet", "Test the ingest"],
      ["Clean and transform", "Add data checks"],
      ["Aggregate and output", "Benchmark"],
      ["Optimize the slowest step", "Record results"],
      ["Write the README", "Push to GitHub"],
      ["Review", "Update log"]
    ]
  },
  {
    title: "Write-up and catch-up",
    days: [
      ["Outline a blog post about what you learned", "3 SQL problems"],
      ["Write the first half", "3 coding problems"],
      ["Write the second half", "3 SQL problems"],
      ["Edit and add charts", "3 coding problems"],
      ["Publish it", "3 problems"],
      ["Catch up on anything missed in weeks 15–18", "Continue catch-up"],
      ["Review", "Update log"]
    ]
  },
  {
    title: "Airflow basics",
    days: [
      ["Install Airflow (or Dagster)", "Run an example DAG"],
      ["DAGs, tasks, and operators", "Write a 3-task DAG"],
      ["Scheduling and dependencies", "Add a schedule and dependencies"],
      ["Passing data between tasks", "Refactor your DAG"],
      ["Wrap your week 9 ETL in a DAG", "Run it end to end"],
      ["Fix failures and clean up", "Continue cleanup"],
      ["Review", "Update log"]
    ]
  },
  {
    title: "Reliable pipelines",
    days: [
      ["Retries and timeouts", "Add them"],
      ["Alerts and failure callbacks", "Add email or Slack alerts"],
      ["Backfills", "Run a backfill"],
      ["Sensors and idempotency", "Make your tasks safe to rerun"],
      ["Testing DAGs", "Write tests"],
      ["Break your pipeline on purpose and recover", "Continue recovery practice"],
      ["Review", "Update log"]
    ]
  },
  {
    title: "Cloud basics (pick AWS or GCP)",
    days: [
      ["Accounts, permissions, and cost alerts", "Set a billing alarm"],
      ["Object storage (S3 or GCS)", "Upload data with code"],
      ["Compute (VM or serverless)", "Run a script there"],
      ["Managed warehouse or query service", "Load and query data"],
      ["Infrastructure as code basics", "Create a bucket with code"],
      ["Connect storage, compute, and query end to end", "Continue the integration"],
      ["Review", "Update log"]
    ]
  },
  {
    title: "Deploy an end-to-end pipeline",
    days: [
      ["Design the pipeline", "Write the design note"],
      ["Ingest to cloud storage", "Tests"],
      ["Transform with Spark or SQL", "Tests"],
      ["Schedule with Airflow", "Add alerts"],
      ["Add data quality checks", "Run it end to end"],
      ["README with architecture diagram", "Push to GitHub"],
      ["Review", "Update log"]
    ]
  },
  {
    title: "Checkpoint",
    days: [
      ["Retake the week 1 SQL test", "Compare scores"],
      ["Retake the Python problem set", "Compare scores"],
      ["Polish your best project", "Fix gaps in the README"],
      ["Update your resume", "Update LinkedIn"],
      ["List your remaining weak spots", "Plan Phase 2 (weeks 25–48)"],
      ["Reward day: review how far you've come", "Celebrate your progress"],
      ["Write a reflection", "Start Phase 2 week 25"]
    ]
  }
];

const phases = [
  {
    id: "fundamentals",
    number: "01",
    title: "Fix fundamentals",
    range: "Weeks 1–24",
    description: "Strengthen SQL, Python, data modeling, distributed processing, orchestration, and cloud. The first 24 weeks include a day-by-day two-hour plan.",
    completion: "SQL window functions feel routine, you can explain a Spark shuffle, and you have one deployed pipeline on GitHub.",
    weeks: phase1Weeks.map((week, index) => ({
      id: `p1w${index + 1}`,
      title: week.title,
      description: index < 5 ? "SQL foundations and query fluency." : index < 9 ? "Production-quality Python and coding practice." : index < 14 ? "Read Designing Data-Intensive Applications and apply the ideas." : index < 19 ? "Learn Spark by building, inspecting, and tuning real jobs." : "Build reliable, cloud-ready data pipelines.",
      days: week.days
    }))
  },
  {
    id: "scale",
    number: "02",
    title: "Scale & ML data",
    range: "Weeks 25–48",
    description: "Learn to process large, messy datasets. Build a public capstone that demonstrates data quality, scale, and reliability.",
    completion: "You can describe how to process terabytes of messy text, and have a public project that proves it.",
    weeks: [
      { title: "Columnar formats and data lakes", description: "Weeks 25–28: Learn Parquet, data lakes, and a table format (Delta Lake or Iceberg); convert a dataset and benchmark it.", tasks: ["Learn Parquet and columnar storage", "Explore data lakes and Delta Lake or Iceberg", "Convert a dataset to the chosen table format", "Benchmark the converted dataset"] },
      { title: "Large-scale text processing", description: "Weeks 29–32: Build a text-processing workflow with filtering, language detection, and deduplication.", tasks: ["Implement text filtering", "Add language detection", "Try MinHash for deduplication", "Measure and document data quality"] },
      { title: "Streaming with Kafka", description: "Weeks 33–36: Learn Kafka fundamentals and build a small streaming pipeline.", tasks: ["Learn Kafka topics, partitions, and consumers", "Build a small streaming pipeline", "Handle failures and replay safely", "Document the pipeline and trade-offs"] },
      { title: "Distributed workload", description: "Weeks 37–40: Run a heavy workload on Ray or Spark and measure cost and speed.", tasks: ["Choose a workload and baseline", "Run it on Ray or Spark", "Measure runtime and resource use", "Compare options and record findings"] },
      { title: "Data quality and reliability", description: "Weeks 41–44: Add quality checks, monitoring, alerts, and lineage to a pipeline.", tasks: ["Add data quality checks", "Add monitoring and alerts", "Track lineage", "Test recovery and backfills"] },
      { title: "Capstone project", description: "Weeks 45–47: Build a cleaning and deduplication pipeline on a public text dataset, with tests and monitoring.", tasks: ["Choose a public text dataset and define scope", "Build cleaning and deduplication steps", "Add tests and monitoring", "Benchmark and document limitations"] },
      { title: "Publish the capstone", description: "Week 48: Publish the capstone on GitHub with a clear README and blog post.", tasks: ["Publish the project on GitHub", "Write a clear README", "Publish a blog post", "Review the Phase 2 completion criteria"] }
    ]
  },
  {
    id: "ml-literacy",
    number: "03",
    title: "ML literacy",
    range: "16 weeks · parallel",
    description: "Build conceptual ML literacy alongside Phase 2. You do not need to become a researcher.",
    completion: "You can explain how a language model is trained and evaluated, and why data quality affects model quality.",
    weeks: [
      { title: "Statistics, probability, and linear algebra", description: "Weeks 1–4: Build the math foundation with approachable resources.", tasks: ["Study statistics and probability basics (Khan Academy)", "Work through 3Blue1Brown linear algebra videos", "Write down concepts that connect to data work", "Review and explain the key ideas in your own words"] },
      { title: "Neural networks: first half", description: "Weeks 5–8: Follow the first half of Karpathy's Neural Networks: Zero to Hero series and code along.", tasks: ["Start Neural Networks: Zero to Hero", "Code along with the first lessons", "Keep notes on training concepts", "Review and reproduce one exercise"] },
      { title: "Neural networks: second half", description: "Weeks 9–12: Finish the series and explain language-model training in your own words.", tasks: ["Continue the series", "Code along with the later lessons", "Explain how a language model trains", "Review your explanation and fill gaps"] },
      { title: "Evaluation and data quality", description: "Weeks 13–14: Learn about LLM evaluation and how data quality affects model quality.", tasks: ["Read about LLM evaluation", "Study how data quality influences model quality", "Write a short summary of what you learned"] },
      { title: "Research reading", description: "Weeks 15–16: Read three recent Company research posts and summarize each.", tasks: ["Read one recent Company research post and summarize it", "Read a second Company research post and summarize it", "Read a third Company research post and summarize it"] }
    ]
  },
  {
    id: "position",
    number: "04",
    title: "Position yourself",
    range: "Weeks 36–60",
    description: "Make your work visible, strengthen your professional story, and find opportunities closer to large-scale or ML-related data.",
    completion: "Your projects and experience are easy to evaluate, and you are building relationships in the field.",
    weeks: [
      { title: "Refresh your professional profile", description: "Week 36: Update your resume and LinkedIn with your projects.", tasks: ["Update your resume with project outcomes", "Update LinkedIn with your projects", "Check that GitHub projects have clear READMEs"] },
      { title: "Monthly publishing habit", description: "Monthly: Publish one blog post or project write-up.", tasks: ["Choose one project or lesson to write about", "Publish one blog post or project write-up", "Link the write-up from your profile"] },
      { title: "Stay current", description: "Monthly: Read one Company research or engineering post and note your thoughts.", tasks: ["Read one Company research or engineering post", "Write down your thoughts and questions", "Connect one takeaway to your own data work"] },
      { title: "Find relevant roles", description: "Weeks 40–52: Look for a role or team with large-scale or ML-related data; apply to 3–5 roles.", tasks: ["Identify teams doing large-scale or ML-related data work", "Review role requirements and locations", "Apply to 3–5 relevant roles", "Record outcomes and follow-ups"] },
      { title: "Build your network", description: "Ongoing: Talk to 1–2 people working in AI data engineering each month.", tasks: ["Reach out to one person in AI data engineering", "Reach out to a second person or follow up", "Record useful advice and next steps"] }
    ]
  },
  {
    id: "interviews",
    number: "05",
    title: "Apply & prepare",
    range: "Final 8 weeks",
    description: "Prepare deliberately for coding, data system design, and behavioral interviews. Apply broadly, not just to one employer.",
    completion: "You have practiced the interview formats and submitted applications to Company and related companies.",
    weeks: [
      { title: "Role research", description: "Week 1: Check the Company careers page and note role requirements, location, and visa options.", tasks: ["Review Company careers and relevant roles", "Note role requirements and location", "Record remote and visa options"] },
      { title: "Timed coding practice", description: "Weeks 2–3: Practice coding interviews with five timed problems per week.", tasks: ["Complete 5 timed coding problems this week", "Review mistakes and repeat the hardest problems", "Complete 5 timed coding problems next week", "Review patterns and weak spots"] },
      { title: "Data system design", description: "Weeks 4–5: Practice data system design and complete two full mock designs out loud.", tasks: ["Practice one data system design prompt", "Complete a full mock design out loud", "Practice a second design prompt", "Complete a second full mock design out loud"] },
      { title: "Behavioral stories", description: "Week 6: Prepare five stories using the STAR format.", tasks: ["Draft 5 STAR stories", "Practice concise spoken answers", "Connect examples to impact and learning"] },
      { title: "Mock interviews", description: "Week 7: Do two mock interviews with a friend or peer.", tasks: ["Complete mock interview 1", "Ask for specific feedback", "Complete mock interview 2", "Review feedback and make a final practice list"] },
      { title: "Applications", description: "Week 8: Apply to Company and 5–10 related companies.", tasks: ["Submit an application to Company if a suitable role is open", "Apply to 5–10 related companies", "Track each application and follow-up date"] }
    ]
  }
];

const recurringTasks = [
  "Solve 3–5 coding or SQL practice problems",
  "Write 3–5 lines in a learning log: what you learned and what confused you",
  "Commit your work to GitHub at least once",
  "Review last week's checklist and carry over anything unfinished"
];

const initialState = { version: 1, startDate: "", checks: {}, notes: {} };
let state = loadState();
let activePhase = "fundamentals";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...initialState };
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.version !== 1 || typeof parsed.checks !== "object") throw new Error("Invalid saved progress.");
    return { ...initialState, ...parsed, checks: parsed.checks || {}, notes: parsed.notes || {} };
  } catch (error) {
    console.error("Could not read saved roadmap progress.", error);
    return { ...initialState };
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    const status = document.getElementById("save-status");
    status.textContent = "Saved on this device";
    status.classList.remove("save-error");
  } catch (error) {
    console.error("Could not save roadmap progress.", error);
    const status = document.getElementById("save-status");
    status.textContent = "Save failed — export a backup";
    status.classList.add("save-error");
  }
}

function checked(key) {
  return state.checks[key] === true;
}

function countedChecked(key) {
  if (checked(key)) return true;
  const match = key.match(/^(p1w\d+-day\d+)-h[12]$/);
  return Boolean(match && checked(`${match[1]}-minimum`));
}

function dayComplete(dayKey) {
  return (checked(`${dayKey}-h1`) && checked(`${dayKey}-h2`)) || checked(`${dayKey}-minimum`);
}

function mark(key, value) {
  const minimumMatch = key.match(/^p1w(\d+)-day\d+-minimum$/);
  if (value && !checked(key) && minimumMatch) {
    const weekPrefix = `p1w${minimumMatch[1]}-day`;
    const minimumDays = Object.keys(state.checks).filter(item => item.startsWith(weekPrefix) && item.endsWith("-minimum") && checked(item)).length;
    if (minimumDays >= 2) {
      window.alert("You can mark up to two minimum days per week.");
      return;
    }
  }
  if (value) state.checks[key] = true;
  else delete state.checks[key];
  saveState();
  render();
}

function allItems() {
  const items = [];
  phases.forEach(phase => phase.weeks.forEach((week, weekIndex) => {
    if (week.days) {
      week.days.forEach((day, dayIndex) => {
        items.push(`${week.id}-day${dayIndex}-h1`, `${week.id}-day${dayIndex}-h2`);
      });
    } else {
      (week.tasks || []).forEach((_, taskIndex) => items.push(`${phase.id}-week${weekIndex}-task${taskIndex}`));
    }
  }));
  recurringTasks.forEach((_, index) => items.push(`recurring-${index}`));
  return items;
}

function progressForPhase(phase) {
  const keys = [];
  phase.weeks.forEach((week, weekIndex) => {
    if (week.days) {
      week.days.forEach((_, dayIndex) => {
        keys.push(`${week.id}-day${dayIndex}-h1`, `${week.id}-day${dayIndex}-h2`);
      });
    } else {
      (week.tasks || []).forEach((_, taskIndex) => keys.push(`${phase.id}-week${weekIndex}-task${taskIndex}`));
    }
  });
  if (phase.id === "fundamentals") recurringTasks.forEach((_, index) => keys.push(`recurring-${index}`));
  const done = keys.filter(countedChecked).length;
  return { done, total: keys.length, percent: keys.length ? Math.round((done / keys.length) * 100) : 0 };
}

function weekProgress(phase, week, weekIndex) {
  const keys = week.days
    ? week.days.flatMap((_, dayIndex) => [`${week.id}-day${dayIndex}-h1`, `${week.id}-day${dayIndex}-h2`])
    : (week.tasks || []).map((_, taskIndex) => `${phase.id}-week${weekIndex}-task${taskIndex}`);
  const done = keys.filter(countedChecked).length;
  return { done, total: keys.length, complete: keys.length > 0 && done === keys.length };
}

function firstIncompleteDay() {
  for (let weekIndex = 0; weekIndex < phase1Weeks.length; weekIndex += 1) {
    const week = phase1Weeks[weekIndex];
    for (let dayIndex = 0; dayIndex < week.days.length; dayIndex += 1) {
      const key = `p1w${weekIndex + 1}-day${dayIndex}`;
      if (!dayComplete(key)) return { weekIndex, dayIndex };
    }
  }
  return null;
}

function dateLabel(date) {
  return new Intl.DateTimeFormat(undefined, { weekday: "long", month: "long", day: "numeric" }).format(date);
}

function scheduledDate(weekIndex, dayIndex) {
  if (!state.startDate) return null;
  const date = new Date(`${state.startDate}T00:00:00`);
  date.setDate(date.getDate() + weekIndex * 7 + dayIndex);
  return date;
}

function renderGlobalProgress() {
  const keys = allItems();
  const done = keys.filter(countedChecked).length;
  const percent = keys.length ? Math.round((done / keys.length) * 100) : 0;
  document.getElementById("overall-percent").textContent = String(percent);
  document.getElementById("overall-progress").style.width = `${percent}%`;
  document.getElementById("completed-count").textContent = `${done} of ${keys.length} items`;
  const current = firstIncompleteDay();
  document.getElementById("streak-label").textContent = current ? `Week ${current.weekIndex + 1} · Day ${current.dayIndex + 1}` : "Phase 1 complete";
}

function renderNavigation() {
  const nav = document.getElementById("phase-nav");
  nav.innerHTML = phases.map(phase => {
    const progress = progressForPhase(phase);
    return `<button class="nav-item ${phase.id === activePhase ? "active" : ""}" type="button" data-phase="${phase.id}" aria-current="${phase.id === activePhase ? "page" : "false"}">
      <span class="nav-num">${phase.number}</span><span class="nav-name">${phase.title}</span><span class="nav-count">${progress.percent}%</span>
    </button>`;
  }).join("");
  nav.querySelectorAll("[data-phase]").forEach(button => button.addEventListener("click", () => {
    activePhase = button.dataset.phase;
    render();
    document.getElementById("phase-detail").scrollIntoView({ behavior: "smooth", block: "start" });
  }));
}

function renderToday() {
  const panel = document.getElementById("today-panel");
  const current = firstIncompleteDay();
  if (!current) {
    panel.innerHTML = `<div class="today-kicker">NEXT UP · PHASE 1 COMPLETE</div><h2 class="today-title">A strong foundation is in place.</h2><p class="today-subtitle">Continue with Phase 2 below, or review any week you want to revisit.</p>
      <div class="today-actions"><button class="primary-action" type="button" data-go="scale">Go to Phase 2</button><span class="today-progress">All 24 weeks complete</span></div>`;
    panel.querySelector("[data-go]").addEventListener("click", () => {
      activePhase = "scale";
      render();
      document.getElementById("phase-detail").scrollIntoView({ behavior: "smooth" });
    });
    return;
  }
  const week = phase1Weeks[current.weekIndex];
  const [h1, h2] = week.days[current.dayIndex];
  const date = scheduledDate(current.weekIndex, current.dayIndex);
  const dateText = date ? ` · planned ${dateLabel(date)}` : "";
  const dayKey = `p1w${current.weekIndex + 1}-day${current.dayIndex}`;
  const complete = dayComplete(dayKey);
  panel.innerHTML = `<div class="today-kicker">YOUR NEXT SESSION · WEEK ${current.weekIndex + 1}, DAY ${current.dayIndex + 1}</div>
    <h2 class="today-title">${DAYS[current.dayIndex]}: ${week.title}</h2>
    <p class="today-subtitle">Pick up here${dateText}. Your next session only advances when both tasks are done.</p>
    <div class="today-actions">
      <button class="primary-action" type="button" data-task="${dayKey}-h1" aria-pressed="${checked(`${dayKey}-h1`)}">${checked(`${dayKey}-h1`) ? "✓ Hour 1 done" : "Mark Hour 1 done"}</button>
      <button type="button" data-task="${dayKey}-h2" aria-pressed="${checked(`${dayKey}-h2`)}">${checked(`${dayKey}-h2`) ? "✓ Hour 2 done" : "Mark Hour 2 done"}</button>
      <span class="today-progress">${week.days[current.dayIndex][0]} · ${week.days[current.dayIndex][1]}</span>
    </div>
    ${complete ? `<div class="today-complete">Nice work. Your next session is ready below.</div>` : ""}`;
  panel.querySelectorAll("[data-task]").forEach(button => button.addEventListener("click", () => {
    mark(button.dataset.task, !checked(button.dataset.task));
    const details = document.querySelector(`[data-week-id="${week.id}"]`);
    if (details) details.open = true;
    const day = document.querySelector(`[data-day-key="${dayKey}"]`);
    if (day) day.open = true;
  }));
}

function checkboxRow(key, label, className = "") {
  const isDone = checked(key);
  return `<label class="check-row ${isDone ? "done" : ""} ${className}">
    <input type="checkbox" data-check="${key}" ${isDone ? "checked" : ""}>
    <span class="check-text">${escapeHtml(label)}</span>
  </label>`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function renderRoutine() {
  const routine = document.getElementById("routine-panel");
  const current = firstIncompleteDay();
  const noteKey = current ? `p1w${current.weekIndex + 1}-day${current.dayIndex}` : "roadmap-reflection";
  routine.innerHTML = `<div class="routine-head"><h2>Every week, keep the basics</h2><span>RECURRING CHECKLIST</span></div>
    ${recurringTasks.map((task, index) => checkboxRow(`recurring-${index}`, task)).join("")}
    <p class="routine-caption">If you fall behind, repeat the week instead of skipping it. Keep a short learning log so tomorrow starts with context.</p>
    <label class="learning-log" for="learning-log">Today's learning log
      <textarea id="learning-log" placeholder="What did you learn? What confused you?">${escapeHtml(state.notes[noteKey] || "")}</textarea>
      <small>This note is saved with your current session on this device.</small>
    </label>`;
  attachCheckboxes(routine);
  routine.querySelector("#learning-log").addEventListener("input", event => {
    state.notes[noteKey] = event.target.value;
    saveState();
  });
}

function renderPlaybook() {
  document.getElementById("playbook-panel").innerHTML = `
    <article class="playbook-card">
      <h3>Make it easy to start</h3>
      <ul>
        <li>Choose a fixed time and place. Put your phone away and close unrelated tabs.</li>
        <li>Use the 5-minute rule when starting feels hard. Never skip two days in a row.</li>
        <li>On a bad day, do 30 minutes of Hour 2. It counts as a minimum day; limit these to twice a week.</li>
        <li>Tick a day after both hours, or mark a minimum day after 30 minutes of Hour 2. Read tomorrow's task the night before.</li>
        <li>Tell a friend about the plan, send a Sunday update, and reward a complete 7-day week.</li>
      </ul>
    </article>
    <article class="playbook-card">
      <h3>The two-hour session</h3>
      <p><strong>Hour 1 · Learn:</strong> 5 minutes to settle in, 45 minutes on exactly the week's topic (no switching), then write 3–5 learning-log lines and take a 10-minute break.</p>
      <p><strong>Hour 2 · Practice:</strong> 5 minutes to set up, 45 minutes on today's task, then commit your work, tick the day, and preview tomorrow.</p>
      <p>If stuck for 15 minutes, look at a hint, then redo the task from scratch.</p>
    </article>
    <article class="playbook-card">
      <h3>A steady weekly rhythm</h3>
      <ul>
        <li><strong>Mon–Thu:</strong> learn the topic, then practice problems.</li>
        <li><strong>Friday:</strong> hands-on build plus practice.</li>
        <li><strong>Saturday:</strong> timed mixed test or mini project.</li>
        <li><strong>Sunday:</strong> review mistakes, update your log, plan the next week.</li>
      </ul>
    </article>
    <article class="playbook-card">
      <h3>Keep the goal in perspective</h3>
      <p class="reality-note">The bigger gap is usually data engineering depth, not advanced math. Prioritize SQL, production-quality Python, data modeling, distributed processing, orchestration, and one cloud. Read <em>Designing Data-Intensive Applications</em> by Martin Kleppmann. Basic statistics and a conceptual understanding of model training are enough to build ML literacy.</p>
      <p>Five years of experience helps, but interviews still test depth. This 12–18 month plan cannot guarantee an offer; the same skills are valuable across the industry.</p>
    </article>
    <article class="playbook-card wide">
      <h3>Build proof of work</h3>
      <p>Try a pipeline that cleans, filters, quality-scores, and deduplicates a large public text dataset (for example, Common Crawl samples). Add tests and monitoring, benchmark it, then publish the project and what you learned. You do not need to be a researcher: understand how models are trained and evaluated at a high level, why data quality matters, and the basics of probability, statistics, and linear algebra.</p>
      <p>If your current role has no large-scale or ML-related data work, moving to a relevant team can be the biggest lever. Publish your work, read Company research and engineering posts, and take time to understand its stated mission before interviewing.</p>
    </article>
    <article class="playbook-card wide">
      <h3>Plan pace honestly</h3>
      <p>The roadmap's weekly checklists estimate 8–10 hours alongside a job, while its detailed daily routine schedules two hours on each of seven days (14 hours per week). Choose a pace you can sustain; the checklist always resumes at your next unfinished day, so a missed date never makes you skip ahead.</p>
    </article>`;
}

function renderPhase() {
  const phase = phases.find(item => item.id === activePhase);
  const progress = progressForPhase(phase);
  const section = document.getElementById("phase-detail");
  section.innerHTML = `<div class="section-heading">
    <div><div class="section-kicker">PHASE ${phase.number} · ${phase.range.toUpperCase()}</div><h2>${phase.title}</h2><p>${phase.description}</p></div>
    <span class="phase-progress-text">${progress.done} / ${progress.total} done</span>
  </div>
  <div class="week-list">${phase.weeks.map((week, weekIndex) => renderWeek(phase, week, weekIndex)).join("")}</div>
  <div class="week-footnote"><strong>Phase complete when:</strong> ${escapeHtml(phase.completion)}${phase.id === "fundamentals" ? "<br><strong>Weekly streak:</strong> Finish all 7 days, or 6 full days plus 1 minimum day. Limit minimum days to twice a week." : ""}</div>`;
  attachCheckboxes(section);
  section.querySelectorAll("[data-day-key]").forEach(day => {
    if (day.dataset.dayKey === getCurrentDayKey()) day.open = true;
  });
  section.querySelectorAll("[data-week-id]").forEach(details => {
    if (details.dataset.weekId === getCurrentWeekId()) details.open = true;
  });
}

function renderWeek(phase, week, weekIndex) {
  const progress = weekProgress(phase, week, weekIndex);
  const id = week.id || `${phase.id}-week${weekIndex}`;
  const label = week.days ? `WEEK ${weekIndex + 1}` : `CHECKPOINT ${weekIndex + 1}`;
  const daysHtml = week.days ? `<div class="day-list">${week.days.map((tasks, dayIndex) => {
    const dayKey = `${week.id}-day${dayIndex}`;
    const planDate = phase.id === "fundamentals" ? scheduledDate(weekIndex, dayIndex) : null;
    const dateSuffix = planDate ? ` · ${new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" }).format(planDate)}` : "";
    return `<details class="day-card" data-day-key="${dayKey}">
      <summary><span>${DAYS[dayIndex]}${dateSuffix}</span><span class="week-status">${Number(countedChecked(`${dayKey}-h1`)) + Number(countedChecked(`${dayKey}-h2`))} / 2${checked(`${dayKey}-minimum`) ? " · min" : ""}</span></summary>
      <div class="day-activity">
        <div class="hour-task"><span class="hour-label">H1</span><span>${escapeHtml(tasks[0])}</span></div>
        <div class="hour-task"><span class="hour-label">H2</span><span>${escapeHtml(tasks[1])}</span></div>
        ${checkboxRow(`${dayKey}-h1`, `Hour 1 · ${tasks[0]}`)}
        ${checkboxRow(`${dayKey}-h2`, `Hour 2 · ${tasks[1]}`)}
        ${checkboxRow(`${dayKey}-minimum`, "Minimum day · complete 30 minutes of Hour 2 (maximum twice this week)")}
      </div>
    </details>`;
  }).join("")}</div>` : `<div class="week-checks">${(week.tasks || []).map((task, taskIndex) => checkboxRow(`${phase.id}-week${weekIndex}-task${taskIndex}`, task)).join("")}</div>`;
  return `<details class="week-card ${progress.complete ? "complete" : ""}" data-week-id="${id}">
    <summary><span class="week-number">${week.days ? String(weekIndex + 1).padStart(2, "0") : "✓"}</span>
      <span class="week-copy"><span class="week-kicker">${label}</span><span class="week-title">${escapeHtml(week.title)}</span></span>
      <span class="week-status">${progress.done}/${progress.total}</span>
    </summary>
    <div class="week-body"><p class="week-description">${escapeHtml(week.description)}</p>${daysHtml}</div>
  </details>`;
}

function getCurrentDayKey() {
  if (activePhase !== "fundamentals") return "";
  const current = firstIncompleteDay();
  return current ? `p1w${current.weekIndex + 1}-day${current.dayIndex}` : "";
}

function getCurrentWeekId() {
  if (activePhase !== "fundamentals") return "";
  const current = firstIncompleteDay();
  return current ? `p1w${current.weekIndex + 1}` : "";
}

function attachCheckboxes(root) {
  root.querySelectorAll("[data-check]").forEach(input => input.addEventListener("change", () => mark(input.dataset.check, input.checked)));
}

function render() {
  const dateInput = document.getElementById("start-date");
  if (dateInput && dateInput.value !== state.startDate) dateInput.value = state.startDate;
  renderGlobalProgress();
  renderNavigation();
  renderToday();
  renderRoutine();
  renderPlaybook();
  renderPhase();
}

document.getElementById("start-date").addEventListener("change", event => {
  state.startDate = event.target.value;
  saveState();
  render();
});

document.getElementById("export-button").addEventListener("click", () => {
  const file = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = "data-engineering-roadmap-progress.json";
  link.click();
  URL.revokeObjectURL(url);
});

document.getElementById("import-button").addEventListener("click", () => document.getElementById("import-file").click());
document.getElementById("import-file").addEventListener("change", async event => {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  try {
    const imported = JSON.parse(await file.text());
    if (!imported || imported.version !== 1 || !imported.checks || typeof imported.checks !== "object" || Array.isArray(imported.checks)) {
      throw new Error("This file is not a valid roadmap backup.");
    }
    state = { ...initialState, ...imported, checks: imported.checks, notes: imported.notes || {} };
    saveState();
    render();
  } catch (error) {
    console.error("Could not import roadmap progress.", error);
    window.alert(`Import failed: ${error.message}`);
  } finally {
    event.target.value = "";
  }
});

document.getElementById("reset-button").addEventListener("click", () => {
  if (!window.confirm("Reset all checklist progress and the start date on this device? This cannot be undone unless you exported a backup.")) return;
  state = { ...initialState, checks: {}, notes: {} };
  saveState();
  render();
});

render();
