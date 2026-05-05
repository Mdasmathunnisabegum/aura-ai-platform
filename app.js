const tracks = [
  {
    title: "Programming Foundations",
    level: "fresher",
    summary: "Python, C, C++, Java, DSA, OOP, debugging, and interview-ready problem solving.",
    modules: ["Python basics to OOP", "C memory model", "Java collections", "DSA practice"]
  },
  {
    title: "SQL and Databases",
    level: "fresher",
    summary: "Queries, joins, normalization, transactions, indexing, and analytics SQL.",
    modules: ["SELECT to window functions", "Schema design", "Indexes", "Query tuning"]
  },
  {
    title: "Cloud Engineering",
    level: "experienced",
    summary: "AWS, Azure, and GCP fundamentals with deployment, IAM, networking, and cost control.",
    modules: ["IAM", "VPC networking", "Compute", "Serverless", "Observability"]
  },
  {
    title: "Cybersecurity",
    level: "experienced",
    summary: "SOC workflows, OWASP, threat modeling, IAM security, SIEM basics, and incident response.",
    modules: ["OWASP Top 10", "SIEM alerts", "Cloud security", "Incident playbooks"]
  },
  {
    title: "DevOps and Platform Engineering",
    level: "experienced",
    summary: "CI/CD, containers, Kubernetes, Terraform, developer portals, SRE, and release automation.",
    modules: ["Docker", "Kubernetes", "Terraform", "GitHub Actions", "Backstage"]
  },
  {
    title: "Data Science",
    level: "fresher",
    summary: "Python, NumPy, pandas, statistics, ML fundamentals, model evaluation, and portfolio projects.",
    modules: ["pandas", "EDA", "ML basics", "Model metrics", "Portfolio notebooks"]
  }
];

const topics = [
  "Python DSA",
  "Cloud IAM",
  "Kubernetes",
  "SOC Analyst",
  "Terraform",
  "SQL Joins",
  "Java OOP",
  "MLOps",
  "OWASP",
  "System Design"
];

const quizzes = [
  {
    question: "Which Python data type is best for key-value lookups?",
    options: ["list", "tuple", "dict", "set"],
    answer: "dict",
    reason: "A dictionary maps keys to values and gives fast average-case lookups."
  },
  {
    question: "What does CI/CD mainly improve?",
    options: ["Manual deployment", "Automated build and release flow", "Password rotation only", "Database storage"],
    answer: "Automated build and release flow",
    reason: "CI/CD automates integration, testing, delivery, and deployment steps."
  },
  {
    question: "Which SQL clause filters grouped aggregate results?",
    options: ["WHERE", "HAVING", "ORDER BY", "LIMIT"],
    answer: "HAVING",
    reason: "HAVING filters after GROUP BY aggregation has been calculated."
  },
  {
    question: "In cloud security, least privilege means:",
    options: ["Give admin to everyone", "Grant only required permissions", "Disable logging", "Use one shared account"],
    answer: "Grant only required permissions",
    reason: "Least privilege reduces blast radius by granting only the access needed."
  }
];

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
    ["Start Python + SQL sprint", "Best for freshers targeting software, data, and analyst roles."],
    ["Build one cloud deployment", "Host a portfolio app with IAM, logs, and cost alerts."],
    ["Practice interview quizzes", "Mix DSA, OS, DBMS, cloud, and security fundamentals."]
  ].forEach(([title, text]) => {
    recommendationList.insertAdjacentHTML("beforeend", `<article><h4>${title}</h4><p>${text}</p></article>`);
  });

  $("#topicCloud").innerHTML = topics.map((topic) => `<span>${topic}</span>`).join("");
}

function renderTracks() {
  const level = $("#levelFilter").value;
  const visibleTracks = tracks.filter((track) => level === "all" || track.level === level);
  $("#trackGrid").innerHTML = visibleTracks.map((track) => `
    <article class="track-card">
      <h4>${track.title}</h4>
      <p>${track.summary}</p>
      <ul>${track.modules.map((module) => `<li>${module}</li>`).join("")}</ul>
    </article>
  `).join("");
}

function addMessage(type, text) {
  const message = document.createElement("div");
  message.className = `message ${type}`;
  message.textContent = text;
  $("#messages").appendChild(message);
  message.scrollIntoView({ behavior: "smooth", block: "end" });
}

function assistantReply(prompt) {
  const lower = prompt.toLowerCase();
  if (lower.includes("cert")) {
    return "For high-package roles, choose certifications that prove job-ready skill: AWS Solutions Architect for cloud, CKA for Kubernetes/platform, Security+ for security foundations, and a strong GitHub portfolio beside any certificate.";
  }
  if (lower.includes("python") || lower.includes("java") || lower.includes("c++") || lower.includes("sql")) {
    return "Start with fundamentals, then build: syntax, memory/model concepts, OOP, data structures, SQL joins, and one real project. I can turn this into a 30-day plan with quizzes and code labs.";
  }
  if (lower.includes("devops") || lower.includes("platform")) {
    return "DevOps and platform engineering should focus on Linux, Git, CI/CD, Docker, Kubernetes, Terraform, observability, and developer experience. A strong project is a self-service deployment portal or automated cloud environment.";
  }
  if (lower.includes("security") || lower.includes("cyber")) {
    return "Cybersecurity learners should cover networking, Linux, IAM, OWASP, SIEM workflows, incident response, and cloud security. For freshers, pair Security+ style knowledge with hands-on labs.";
  }
  if (lower.includes("data")) {
    return "For data science, build Python, statistics, SQL, pandas, visualization, machine learning basics, and model evaluation. Recruiters like clear notebooks, clean storytelling, and deployed mini-projects.";
  }
  return "I can guide you by role and experience. Tell me your target role, current level, and time per day, and I will recommend a learning path, projects, certifications, and interview practice.";
}

function renderQuiz() {
  const quiz = quizzes[currentQuiz];
  $("#quizQuestion").textContent = quiz.question;
  $("#quizFeedback").textContent = "";
  $("#quizOptions").innerHTML = quiz.options.map((option) => `<button type="button">${option}</button>`).join("");
  $$("#quizOptions button").forEach((button) => {
    button.addEventListener("click", () => {
      const isCorrect = button.textContent === quiz.answer;
      button.classList.add(isCorrect ? "correct" : "wrong");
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
      <p>${skills.join(" • ")}</p>
    </article>
    <article>
      <h4>Certifications with hiring signal</h4>
      <p>${roadmap.certs.join(" • ")}</p>
    </article>
    <article>
      <h4>Package-focused strategy</h4>
      <p>Complete one certification, publish two real projects on GitHub, write crisp case studies, and practice role-specific interviews every week.</p>
    </article>
  `;
}

function runCode() {
  const language = $("#languageSelect").value;
  const source = $("#codeInput").value;
  const output = $("#codeOutput");

  if (language !== "javascript") {
    output.textContent = `Aura can explain ${language.toUpperCase()} now. To execute this language in production, connect a secure sandbox backend such as Docker, Judge0, or a private runner.\n\nCode review:\n${source}`;
    return;
  }

  const logs = [];
  const originalLog = console.log;
  console.log = (...args) => logs.push(args.join(" "));
  try {
    Function(`"use strict";\n${source}`)();
    output.textContent = logs.join("\n") || "Code ran successfully with no console output.";
  } catch (error) {
    output.textContent = error.message;
  } finally {
    console.log = originalLog;
  }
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
$("#languageSelect").addEventListener("change", (event) => {
  $("#codeInput").value = codeExamples[event.target.value];
});
$("#runCodeButton").addEventListener("click", runCode);
$("#nextQuizButton").addEventListener("click", () => {
  currentQuiz = (currentQuiz + 1) % quizzes.length;
  renderQuiz();
});
$("#careerButton").addEventListener("click", renderCareer);
$("#saveAdminButton").addEventListener("click", () => {
  $("#adminFeedback").textContent = "Saved locally for this prototype. In production, this will update the admin database.";
});
$("#promptForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = $("#promptInput");
  const prompt = input.value.trim();
  if (!prompt) return;
  addMessage("user", prompt);
  input.value = "";
  setTimeout(() => addMessage("ai", assistantReply(prompt)), 260);
});

renderDashboard();
renderTracks();
renderQuiz();
renderCareer();
$("#codeInput").value = codeExamples.javascript;
addMessage("ai", "Hi, I am Aura AI. Tell me your experience level and target role, and I will shape a learning path for you.");

if (sessionRole) {
  signIn(sessionRole);
}
