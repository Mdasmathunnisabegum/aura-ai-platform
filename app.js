const tracks = [
  {
    title: "Python",
    level: "fresher",
    topic: "programming",
    summary: "Start from syntax and variables, then move into functions, OOP, files, errors, modules, DSA, and projects.",
    modules: ["Basics", "Control flow", "Functions", "OOP", "Data structures", "File handling", "Mini projects"],
    w3: "https://www.w3schools.com/python/"
  },
  {
    title: "C",
    level: "fresher",
    topic: "programming",
    summary: "Build strong fundamentals with memory, pointers, arrays, strings, structs, and compiled programming.",
    modules: ["Syntax", "Loops", "Arrays", "Pointers", "Strings", "Structs", "Memory"],
    w3: "https://www.w3schools.com/c/"
  },
  {
    title: "C++",
    level: "fresher",
    topic: "programming",
    summary: "Learn OOP, STL, vectors, maps, classes, templates, and competitive-style problem solving.",
    modules: ["Syntax", "Classes", "Inheritance", "STL", "Vectors", "Maps", "Algorithms"],
    w3: "https://www.w3schools.com/cpp/"
  },
  {
    title: "Java",
    level: "fresher",
    topic: "programming",
    summary: "Move from Java basics to OOP, collections, exceptions, streams, JDBC, and backend readiness.",
    modules: ["Syntax", "OOP", "Collections", "Exceptions", "Streams", "JDBC", "Spring direction"],
    w3: "https://www.w3schools.com/java/"
  },
  {
    title: "SQL",
    level: "fresher",
    topic: "programming",
    summary: "Master queries, joins, grouping, subqueries, constraints, indexes, and interview-ready database thinking.",
    modules: ["SELECT", "WHERE", "JOIN", "GROUP BY", "HAVING", "Subqueries", "Indexes"],
    w3: "https://www.w3schools.com/sql/"
  },
  {
    title: "Cloud Engineering",
    level: "experienced",
    topic: "cloud",
    summary: "AWS, Azure, and GCP fundamentals with deployment, IAM, networking, serverless, logging, and cost control.",
    modules: ["IAM", "VPC networking", "Compute", "Storage", "Serverless", "Observability"],
    w3: "https://www.w3schools.com/aws/"
  },
  {
    title: "Cybersecurity",
    level: "experienced",
    topic: "security",
    summary: "SOC workflows, OWASP, threat modeling, IAM security, SIEM basics, and incident response.",
    modules: ["Networking", "Linux", "OWASP", "SIEM", "IAM", "Incident response"],
    w3: "https://www.w3schools.com/cybersecurity/"
  },
  {
    title: "DevOps and Platform Engineering",
    level: "experienced",
    topic: "devops",
    summary: "CI/CD, containers, Kubernetes, Terraform, developer portals, SRE, and release automation.",
    modules: ["Git", "Docker", "CI/CD", "Kubernetes", "Terraform", "Observability"],
    w3: "https://www.w3schools.com/git/"
  },
  {
    title: "Data Science",
    level: "fresher",
    topic: "data",
    summary: "Python, statistics, NumPy, pandas, visualization, ML fundamentals, evaluation, and portfolio projects.",
    modules: ["Python", "Statistics", "NumPy", "pandas", "Visualization", "ML basics"],
    w3: "https://www.w3schools.com/datascience/"
  }
];

const topics = [
  "Python DSA",
  "C pointers",
  "C++ STL",
  "Java OOP",
  "SQL joins",
  "Cloud IAM",
  "Kubernetes",
  "SOC analyst",
  "Terraform",
  "MLOps"
];

const quizzes = {
  python: [
    {
      question: "Which Python data type is best for key-value lookups?",
      options: ["list", "tuple", "dict", "set"],
      answer: "dict",
      reason: "A dictionary maps keys to values and gives fast average-case lookups."
    },
    {
      question: "What is the time complexity of checking whether a key exists in a Python dict on average?",
      options: ["O(1)", "O(n)", "O(log n)", "O(n^2)"],
      answer: "O(1)",
      reason: "Python dictionaries are hash-table based, so average lookup is constant time."
    }
  ],
  c: [
    {
      question: "What does a pointer store in C?",
      options: ["A memory address", "Only an integer", "A loop count", "A compiler command"],
      answer: "A memory address",
      reason: "Pointers store addresses, which lets C work directly with memory."
    },
    {
      question: "Which function prints output in C?",
      options: ["cout", "printf", "println", "echo"],
      answer: "printf",
      reason: "printf is the standard formatted output function from stdio.h."
    }
  ],
  cpp: [
    {
      question: "Which C++ container gives dynamic array behavior?",
      options: ["vector", "stack only", "struct", "namespace"],
      answer: "vector",
      reason: "std::vector stores elements contiguously and grows dynamically."
    },
    {
      question: "Which library contains many C++ containers like vector and map?",
      options: ["STL", "JVM", "NumPy", "DOM"],
      answer: "STL",
      reason: "The Standard Template Library provides containers, iterators, and algorithms."
    }
  ],
  java: [
    {
      question: "Which Java concept bundles data and methods together?",
      options: ["Class", "Cloud", "Index", "Pointer arithmetic"],
      answer: "Class",
      reason: "A class defines fields and methods for objects."
    },
    {
      question: "Which Java collection stores unique values?",
      options: ["ArrayList", "HashSet", "String", "Scanner"],
      answer: "HashSet",
      reason: "HashSet stores unique elements and gives fast average contains checks."
    }
  ],
  sql: [
    {
      question: "Which SQL clause filters grouped aggregate results?",
      options: ["WHERE", "HAVING", "ORDER BY", "LIMIT"],
      answer: "HAVING",
      reason: "HAVING filters after GROUP BY aggregation has been calculated."
    },
    {
      question: "Which SQL command combines rows from two tables using related columns?",
      options: ["JOIN", "DROP", "TRUNCATE", "COMMIT"],
      answer: "JOIN",
      reason: "JOIN combines related rows, commonly through primary and foreign keys."
    }
  ],
  cloud: [
    {
      question: "In cloud security, least privilege means:",
      options: ["Give admin to everyone", "Grant only required permissions", "Disable logging", "Use one shared account"],
      answer: "Grant only required permissions",
      reason: "Least privilege reduces blast radius by granting only the access needed."
    },
    {
      question: "Which cloud topic controls who can access what?",
      options: ["IAM", "CSS", "HTML", "DNS cache only"],
      answer: "IAM",
      reason: "Identity and Access Management defines identities, roles, permissions, and policies."
    }
  ],
  security: [
    {
      question: "What does a SIEM mainly help with?",
      options: ["Security log monitoring", "Image editing", "Mobile charging", "CSS layout"],
      answer: "Security log monitoring",
      reason: "SIEM tools collect and correlate security events for detection and response."
    },
    {
      question: "Which list is widely used for web app security risks?",
      options: ["OWASP Top 10", "HTML colors", "ASCII table", "HTTP fonts"],
      answer: "OWASP Top 10",
      reason: "OWASP Top 10 summarizes common and critical web application security risks."
    }
  ],
  devops: [
    {
      question: "What does CI/CD mainly improve?",
      options: ["Manual deployment", "Automated build and release flow", "Password rotation only", "Database storage"],
      answer: "Automated build and release flow",
      reason: "CI/CD automates integration, testing, delivery, and deployment steps."
    },
    {
      question: "Which tool is commonly used for container orchestration?",
      options: ["Kubernetes", "Photoshop", "Excel formula", "SMTP"],
      answer: "Kubernetes",
      reason: "Kubernetes schedules and manages containerized workloads."
    }
  ],
  data: [
    {
      question: "Which Python library is commonly used for tabular data analysis?",
      options: ["pandas", "Spring", "Terraform", "Nginx"],
      answer: "pandas",
      reason: "pandas provides DataFrame structures for tabular data analysis."
    },
    {
      question: "What should you check to avoid overfitting?",
      options: ["Validation performance", "Only training score", "File name length", "Button color"],
      answer: "Validation performance",
      reason: "Validation results show whether a model generalizes beyond training data."
    }
  ]
};

const codeExamples = {
  javascript: `const skills = ["Python", "SQL", "Cloud", "DevOps"];
const roadmap = skills.map((skill, index) => \`\${index + 1}. Master \${skill}\`);
console.log(roadmap.join("\\n"));`,
  python: `skills = ["Python", "SQL", "Cloud", "DevOps"]
for index, skill in enumerate(skills, start=1):
    print(f"{index}. Master {skill}")`,
  c: `#include <stdio.h>

int main() {
    printf("Master C fundamentals, pointers, and memory.\\n");
    return 0;
}`,
  cpp: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<string> skills = {"DSA", "OOP", "STL"};
    for (const auto& skill : skills) cout << skill << endl;
    return 0;
}`,
  java: `class Main {
    public static void main(String[] args) {
        System.out.println("Learn Java OOP, collections, streams, and Spring.");
    }
}`,
  sql: `SELECT skill, COUNT(*) AS lessons_completed
FROM learner_progress
GROUP BY skill
HAVING COUNT(*) >= 5
ORDER BY lessons_completed DESC;`
};

const careerMap = {
  software: {
    fresher: ["Python or Java", "DSA", "SQL", "Git/GitHub", "2 portfolio projects"],
    experienced: ["System design", "Cloud basics", "Microservices", "Testing strategy", "Performance tuning"],
    certs: ["Oracle Java Foundations", "Meta Back-End Developer", "AWS Cloud Practitioner"]
  },
  cloud: {
    fresher: ["Linux", "Networking", "AWS core services", "IAM", "One deployment project"],
    experienced: ["Architecture patterns", "Terraform", "Kubernetes", "Security", "Cost optimization"],
    certs: ["AWS Solutions Architect Associate", "Azure Administrator Associate", "Google Associate Cloud Engineer"]
  },
  security: {
    fresher: ["Networking", "Linux", "OWASP", "SIEM basics", "TryHackMe labs"],
    experienced: ["Threat modeling", "Cloud security", "Incident response", "Detection engineering", "Forensics"],
    certs: ["CompTIA Security+", "Certified Ethical Hacker", "AWS Security Specialty"]
  },
  devops: {
    fresher: ["Linux", "Git", "Docker", "CI/CD", "Cloud deployment"],
    experienced: ["Kubernetes", "Terraform", "SRE", "Platform APIs", "Golden paths"],
    certs: ["CKA", "HashiCorp Terraform Associate", "AWS DevOps Engineer Professional"]
  },
  data: {
    fresher: ["Python", "Statistics", "pandas", "SQL", "3 notebook projects"],
    experienced: ["ML systems", "Feature engineering", "MLOps", "Experimentation", "Model monitoring"],
    certs: ["Google Data Analytics", "Microsoft Azure Data Scientist", "TensorFlow Developer"]
  }
};

const quizState = {};
let currentQuiz = 0;
let sessionRole = localStorage.getItem("auraRole") || "";

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const authView = $("#authView");
const platformView = $("#platformView");
const sidebar = $(".sidebar");

function signIn(role) {
  sessionRole = role;
  localStorage.setItem("auraRole", role);
  authView.classList.add("hidden");
  platformView.classList.remove("hidden");
  $("#activeRoleLabel").textContent = role === "admin" ? "Admin mode" : "Student mode";
  $$(".admin-only").forEach((item) => item.classList.toggle("hidden", role !== "admin"));
  renderDashboard();
}

function signOut() {
  localStorage.removeItem("auraRole");
  sessionRole = "";
  platformView.classList.add("hidden");
  authView.classList.remove("hidden");
}

function showView(name) {
  $$(".view").forEach((view) => view.classList.remove("active"));
  $(`#${name}View`).classList.add("active");
  $$(".nav-item").forEach((item) => item.classList.toggle("active", item.dataset.view === name));
  $("#pageTitle").textContent = name.charAt(0).toUpperCase() + name.slice(1);
  sidebar.classList.remove("open");
}

function renderDashboard() {
  const recommendationList = $("#recommendationList");
  recommendationList.innerHTML = "";
  [
    ["Choose a technology in AI Assistant", "Tell Aura what you want to learn and it will suggest path, projects, quiz, and certification."],
    ["Practice in Code Labs", "Run code, inspect output, and read time/space complexity suggestions."],
    ["Take topic quizzes", "Select Python, C, C++, Java, SQL, cloud, security, DevOps, or data science and earn marks."]
  ].forEach(([title, text]) => {
    recommendationList.insertAdjacentHTML("beforeend", `<article><h4>${title}</h4><p>${text}</p></article>`);
  });

  $("#topicCloud").innerHTML = topics.map((topic) => `<span>${topic}</span>`).join("");
}

function renderTracks() {
  const level = $("#levelFilter").value;
  const topic = $("#topicFilter").value;
  const visibleTracks = tracks.filter((track) => {
    const levelMatch = level === "all" || track.level === level;
    const topicMatch = topic === "all" || track.topic === topic;
    return levelMatch && topicMatch;
  });
  $("#trackGrid").innerHTML = visibleTracks.map((track) => `
    <article class="track-card">
      <div class="track-topline">
        <span>${track.level}</span>
        <span>${track.topic}</span>
      </div>
      <h4>${track.title}</h4>
      <p>${track.summary}</p>
      <ul>${track.modules.map((module) => `<li>${module}</li>`).join("")}</ul>
      <a class="resource-link" href="${track.w3}">Open W3Schools basics</a>
    </article>
  `).join("");
}

function addMessage(type, text) {
  const message = document.createElement("div");
  message.className = `message ${type}`;
  message.innerHTML = formatAssistantText(text);
  $("#messages").appendChild(message);
  message.scrollIntoView({ behavior: "smooth", block: "end" });
}

function formatAssistantText(text) {
  const escaped = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  return escaped
    .replace(/\n/g, "<br>")
    .replace(/(https:\/\/[^\s<]+)/g, '<a href="$1" class="chat-link">$1</a>');
}

function detectTechnologies(prompt) {
  const lower = prompt.toLowerCase();
  const matches = [];
  const checks = [
    ["Python", /\bpython\b/],
    ["C++", /\bc\+\+\b|\bcpp\b/],
    ["Java", /\bjava\b/],
    ["C", /\bc\b|\bpointer\b/],
    ["SQL", /\bsql\b|\bdatabase\b|\bquery\b/],
    ["Cloud Engineering", /\bcloud\b|\baws\b|\bazure\b|\bgcp\b/],
    ["Cybersecurity", /\bsecurity\b|\bcyber\b|\bsoc\b|\bowasp\b/],
    ["DevOps and Platform Engineering", /\bdevops\b|\bplatform\b|\bkubernetes\b|\bterraform\b|\bdocker\b|\bci\/cd\b/],
    ["Data Science", /\bdata science\b|\bmachine learning\b|\bml\b|\bpandas\b|\bmodel\b/]
  ];

  checks.forEach(([name, regex]) => {
    if (regex.test(lower) && !matches.includes(name)) matches.push(name);
  });
  return matches;
}

function getTrackByTitle(title) {
  return tracks.find((item) => item.title === title || item.title.startsWith(title));
}

function experienceLabel(prompt) {
  const lower = prompt.toLowerCase();
  if (lower.includes("fresher") || lower.includes("beginner") || lower.includes("start")) return "fresher";
  if (lower.includes("experienced") || lower.includes("working") || lower.includes("job")) return "experienced";
  return "";
}

function compareTechnologies(technologies, prompt) {
  const level = experienceLabel(prompt);
  const names = technologies.join(" and ");
  const fresherAdvice = level === "fresher" ? "Since you are a fresher, choose the one that helps you build projects quickly and clear interviews confidently." : "Choose based on your target role and the projects you want to show.";

  if (technologies.includes("Python") && technologies.includes("Java")) {
    return `Good question. ${fresherAdvice}\n\nMy suggestion: start with Python first if you want faster confidence, data science, automation, AI, or quick projects. Choose Java first if your target is backend development, enterprise jobs, Android direction, or strong OOP interview preparation.\n\nBest path for a fresher:\n1. Learn Python basics for 2 weeks: variables, loops, functions, lists, dicts, files.\n2. Practice DSA logic in Python for 4 weeks: arrays, strings, hashing, recursion.\n3. Then learn Java OOP and collections for job interviews.\n\nSo the best answer is: Python first, Java next. That gives you speed plus job-ready depth.\n\nPython basics: https://www.w3schools.com/python/\nJava basics: https://www.w3schools.com/java/`;
  }

  return `You are comparing ${names}. I would decide by goal:\n\nIf you want quick projects and AI/data work, pick Python. If you want backend enterprise jobs, pick Java. If you want system-level understanding, pick C or C++. If you want analyst/backend database roles, pick SQL.\n\nTell me your target role and daily study time, and I will turn this into a week-by-week plan.`;
}

function technologyRoadmap(technology, prompt) {
  const track = getTrackByTitle(technology);
  const level = experienceLabel(prompt);
  const modules = track ? track.modules.join(" -> ") : "Basics -> practice -> project -> quiz -> interview prep";
  const basics = track ? track.w3 : "";
  const levelText = level === "experienced"
    ? "I will keep it practical and project-focused because you already have some background."
    : "I will keep it beginner-friendly and build confidence step by step.";

  const projects = {
    Python: "Build a marks calculator, file organizer, quiz app, and small API project.",
    C: "Build a calculator, student record system, string utility, and pointer practice programs.",
    "C++": "Build a DSA practice toolkit, bank system using OOP, and STL-based problem solutions.",
    Java: "Build an OOP banking app, collection-based library system, and simple Spring-ready backend design.",
    SQL: "Build an employee database, sales dashboard queries, and interview joins practice.",
    "Cloud Engineering": "Deploy a static website, create IAM roles, add logs, and document the architecture.",
    Cybersecurity: "Create an OWASP checklist, analyze sample logs, and write an incident response report.",
    "DevOps and Platform Engineering": "Build a CI/CD pipeline, Dockerize an app, and deploy it with infrastructure as code.",
    "Data Science": "Build an EDA notebook, prediction model, and dashboard-style project story."
  };

  return `Nice, ${technology} is a strong choice. ${levelText}\n\nLearning path:\n${modules}\n\nPractice plan:\n1. Learn one concept.\n2. Write 3 small programs or exercises.\n3. Run the code and check output.\n4. Write the logic in plain English.\n5. Add time complexity and space complexity.\n\nProject idea:\n${projects[technology] || "Build one practical portfolio project that proves the skill."}\n\nStart basics here: ${basics}`;
}

function codeHelpResponse(prompt) {
  const lower = prompt.toLowerCase();
  if (lower.includes("array") || lower.includes("list")) {
    return "For array/list problems, the best logic usually starts by asking: do I need order, fast lookup, or pairs?\n\nCommon choices:\n1. One pass for simple counting: O(n) time, O(1) space.\n2. Hash map/set for lookup or duplicates: O(n) time, O(n) space.\n3. Two pointers for sorted arrays: O(n) time, O(1) space.\n4. Binary search for sorted search: O(log n) time, O(1) space.\n\nIf you paste the exact problem, I will suggest the best approach and code.";
  }

  return "When coding, use this structure:\n\n1. Understand input and output.\n2. Pick the right data structure.\n3. Write simple logic first.\n4. Test with small examples.\n5. Explain time and space complexity.\n\nPaste your code or problem statement and I will help with logic, output, optimization, and complexity.";
}

function assistantReply(prompt) {
  const lower = prompt.toLowerCase();
  const technologies = detectTechnologies(prompt);

  if (/\bhi\b|\bhello\b|\bhey\b/.test(lower)) {
    return "Hey, I am Aura AI. Tell me what you want to learn, your current level, and your goal. I can suggest a learning path, explain concepts, help with code, give quizzes, recommend certifications, and guide you like a friendly mentor.";
  }

  if (lower.includes("complexity") || lower.includes("best logic") || lower.includes("optimize") || lower.includes("code")) {
    return codeHelpResponse(prompt);
  }

  if (technologies.length > 1 || lower.includes(" or ")) {
    return compareTechnologies(technologies.length ? technologies : ["Python", "Java"], prompt);
  }

  if (technologies.length === 1) {
    return technologyRoadmap(technologies[0], prompt);
  }

  if (lower.includes("cert")) {
    return "For better job chances and higher packages, combine certification with proof of work.\n\nStrong certification choices:\nCloud: AWS Solutions Architect Associate, Azure Administrator, Google Associate Cloud Engineer.\nDevOps/platform: CKA, Terraform Associate, AWS DevOps Engineer.\nCybersecurity: Security+, CEH, AWS Security Specialty.\nData: Google Data Analytics, Azure Data Scientist, TensorFlow Developer.\n\nImportant: certificate alone is not enough. Add 2 GitHub projects, a clean resume, and interview practice.";
  }

  if (lower.includes("roadmap") || lower.includes("learn") || lower.includes("study")) {
    return "I can build your roadmap. Tell me three things: technology, experience level, and daily study time.\n\nExample: I am fresher, I want cloud, I can study 2 hours daily.\n\nThen I will give you a step-by-step plan with basics, practice, projects, quizzes, certifications, and interview preparation.";
  }

  return "I can help with that. To give the best answer, tell me your target technology or role. You can ask things like:\n\nShould I learn Python or Java as a fresher?\nGive me a cloud roadmap.\nExplain SQL joins.\nSuggest best logic and complexity for an array problem.\nWhich certification should I do for DevOps?";
}

async function requestChatReply(prompt) {
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: prompt })
    });
    const result = await response.json();
    return result.reply || assistantReply(prompt);
  } catch (error) {
    return assistantReply(prompt);
  }
}

function activeQuizList() {
  return quizzes[$("#quizTopicSelect").value] || quizzes.python;
}

function getQuizTopicState() {
  const topic = $("#quizTopicSelect").value;
  if (!quizState[topic]) quizState[topic] = { correct: 0, attempted: 0, answeredQuestions: new Set() };
  return quizState[topic];
}

function gradeFromPercent(percent) {
  if (percent >= 90) return "A+";
  if (percent >= 80) return "A";
  if (percent >= 70) return "B";
  if (percent >= 60) return "C";
  if (percent >= 40) return "D";
  return "Needs practice";
}

function updateQuizScore() {
  const state = getQuizTopicState();
  const percent = state.attempted ? Math.round((state.correct / state.attempted) * 100) : 0;
  $("#quizMarks").textContent = `Marks: ${state.correct} / ${state.attempted}`;
  $("#quizGrade").textContent = state.attempted ? `Grade: ${gradeFromPercent(percent)} (${percent}%)` : "Grade: Start";
}

function renderQuiz() {
  const list = activeQuizList();
  currentQuiz = currentQuiz % list.length;
  const quiz = list[currentQuiz];
  $("#quizQuestion").textContent = quiz.question;
  $("#quizFeedback").textContent = "";
  $("#quizOptions").innerHTML = quiz.options.map((option) => `<button type="button">${option}</button>`).join("");
  updateQuizScore();

  $$("#quizOptions button").forEach((button) => {
    button.addEventListener("click", () => {
      const state = getQuizTopicState();
      const questionKey = `${$("#quizTopicSelect").value}-${currentQuiz}`;
      const isCorrect = button.textContent === quiz.answer;
      $$("#quizOptions button").forEach((optionButton) => {
        optionButton.disabled = true;
        optionButton.classList.toggle("correct", optionButton.textContent === quiz.answer);
      });
      if (!isCorrect) button.classList.add("wrong");
      if (!state.answeredQuestions.has(questionKey)) {
        state.attempted += 1;
        if (isCorrect) state.correct += 1;
        state.answeredQuestions.add(questionKey);
      }
      updateQuizScore();
      $("#quizFeedback").textContent = isCorrect ? `Correct. ${quiz.reason}` : `Not quite. ${quiz.reason}`;
    });
  });
}

function renderCareer() {
  const experience = $("#experienceSelect").value;
  const role = $("#roleSelect").value;
  const roadmap = careerMap[role];
  const skills = roadmap[experience];
  $("#careerOutput").innerHTML = `
    <article>
      <h4>Skills to prioritize</h4>
      <p>${skills.join(" - ")}</p>
    </article>
    <article>
      <h4>Certifications with hiring signal</h4>
      <p>${roadmap.certs.join(" - ")}</p>
    </article>
    <article>
      <h4>Package-focused strategy</h4>
      <p>Complete one certification, publish two real projects on GitHub, write crisp case studies, and practice role-specific interviews every week.</p>
    </article>
  `;
}

async function runCode() {
  const language = $("#languageSelect").value;
  const source = $("#codeInput").value;
  const output = $("#codeOutput");
  $("#runCodeButton").disabled = true;
  output.textContent = "Running code...";

  try {
    const response = await fetch("/api/run", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ language, source })
    });
    const result = await response.json();
    const stdout = result.stdout ? `Output:\n${result.stdout.trim()}` : "Output:\n(no output)";
    const stderr = result.stderr ? `\n\nNotes / errors:\n${result.stderr.trim()}` : "";
    const complexity = result.complexity ? `\n\nLogic and complexity:\n${result.complexity}` : "";
    output.textContent = `${stdout}${stderr}${complexity}`;
  } catch (error) {
    const result = runCodeInBrowser(language, source);
    const stdout = result.stdout ? `Output:\n${result.stdout.trim()}` : "Output:\n(no output)";
    const stderr = result.stderr ? `\n\nNotes / errors:\n${result.stderr.trim()}` : "";
    const complexity = result.complexity ? `\n\nLogic and complexity:\n${result.complexity}` : "";
    output.textContent = `${stdout}${stderr}${complexity}`;
  } finally {
    $("#runCodeButton").disabled = false;
  }
}

function runCodeInBrowser(language, source) {
  if (language === "javascript") {
    const logs = [];
    const originalLog = console.log;
    console.log = (...args) => logs.push(args.join(" "));
    try {
      Function(`"use strict";\n${source}`)();
      return {
        stdout: logs.join("\n") || "Code ran successfully with no console output.",
        stderr: "",
        complexity: "Browser mode: JavaScript ran on this page. For most simple snippets, check loops and data structures to estimate time and space complexity."
      };
    } catch (error) {
      return {
        stdout: "",
        stderr: error.message,
        complexity: "Fix the syntax/runtime error first, then analyze the algorithm."
      };
    } finally {
      console.log = originalLog;
    }
  }

  if (language === "sql") {
    return {
      stdout: "SQL practice output:\nskill | lessons_completed\nPython | 8\nSQL | 7\nCloud | 5",
      stderr: "Free hosted mode simulates SQL. For real SQL execution, connect SQLite/PostgreSQL on a backend.",
      complexity: "SQL logic: filter early, join on indexed keys, aggregate only needed rows, and inspect query plans for large tables."
    };
  }

  return {
    stdout: "Free hosted mode cannot execute this language directly in the browser.",
    stderr: `${language.toUpperCase()} needs a secure backend compiler/runtime. Locally, Aura AI can run it when Python/GCC/G++/JDK are installed. Online, use a safe code-runner service such as Judge0 or a containerized backend.`,
    complexity: "Still write the logic first, then estimate complexity from loops, recursion, data structures, and input size."
  };
}

function renderQuickPrompts() {
  const prompts = [
    "I am fresher. Should I learn Python or Java?",
    "Give me a DevOps roadmap with certifications.",
    "Explain SQL joins with quiz practice.",
    "Suggest best logic and complexity for arrays.",
    "How do I start cybersecurity?"
  ];
  $("#quickPrompts").innerHTML = prompts.map((prompt) => `<button type="button">${prompt}</button>`).join("");
  $$("#quickPrompts button").forEach((button) => {
    button.addEventListener("click", () => {
      $("#promptInput").value = button.textContent;
      $("#promptForm").requestSubmit();
    });
  });
}

function renderArchitectureControls() {
  const details = {
    "API Gateway": "API Gateway is the front door for Aura AI. It receives chat, quiz, code runner, login, and admin requests, then sends each request to the correct backend service.",
    "LLM Router": "LLM Router decides which AI model should answer. In production it can choose Grok, OpenAI, Gemini, or a cheaper fallback model depending on the question.",
    "Web Search Tool": "Web Search Tool lets Aura AI check trusted learning websites and current documentation before answering. This is how the platform can stay updated.",
    "Vector Knowledge Base": "Vector Knowledge Base stores lessons, notes, quizzes, uploaded PDFs, and admin content so the chatbot can answer using Aura AI's own learning material.",
    "Admin Content Console": "Admin Content Console is where you, as admin, can update lessons, quizzes, certifications, announcements, and learning paths without changing code."
  };

  $$("#integrationStack button").forEach((button) => {
    button.addEventListener("click", () => {
      const layer = button.dataset.architecture;
      $("#architectureNote").textContent = details[layer];
      addMessage("ai", `${layer}: ${details[layer]}`);
    });
  });
}

$("#loginForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const role = new FormData(event.currentTarget).get("role");
  const email = $("#emailInput").value.trim();
  const password = $("#passwordInput").value;

  if (role === "admin" && (email !== "admin@aura.ai" || password !== "aura-admin")) {
    alert("Use the demo admin credentials shown below the form.");
    return;
  }

  signIn(role);
});

$("#logoutButton").addEventListener("click", signOut);
$("#menuButton").addEventListener("click", () => sidebar.classList.toggle("open"));

$$(".nav-item").forEach((item) => item.addEventListener("click", () => showView(item.dataset.view)));
$$("[data-jump]").forEach((item) => item.addEventListener("click", () => showView(item.dataset.jump)));

$("#levelFilter").addEventListener("change", renderTracks);
$("#topicFilter").addEventListener("change", renderTracks);
$("#languageSelect").addEventListener("change", (event) => {
  $("#codeInput").value = codeExamples[event.target.value];
});
$("#runCodeButton").addEventListener("click", runCode);
$("#quizTopicSelect").addEventListener("change", () => {
  currentQuiz = 0;
  renderQuiz();
});
$("#nextQuizButton").addEventListener("click", () => {
  currentQuiz = (currentQuiz + 1) % activeQuizList().length;
  renderQuiz();
});
$("#careerButton").addEventListener("click", renderCareer);
$("#saveAdminButton").addEventListener("click", () => {
  $("#adminFeedback").textContent = "Saved locally for this prototype. In production, this will update the admin database.";
});
$("#promptForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = $("#promptInput");
  const askButton = $("#promptForm button");
  const prompt = input.value.trim();
  if (!prompt) return;
  addMessage("user", prompt);
  input.value = "";
  askButton.disabled = true;
  requestChatReply(prompt)
    .then((reply) => addMessage("ai", reply))
    .finally(() => {
      askButton.disabled = false;
    });
});

renderDashboard();
renderTracks();
renderQuiz();
renderCareer();
renderQuickPrompts();
renderArchitectureControls();
$("#codeInput").value = codeExamples.javascript;
addMessage("ai", "Hi, I am Aura AI. Tell me what technology you want to learn, and I will give you a pathway, W3Schools basics, practice, quizzes, projects, and complexity guidance.");

if (sessionRole) {
  signIn(sessionRole);
}
