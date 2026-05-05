const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");
const { spawn } = require("child_process");

const root = __dirname;
const port = Number(process.env.PORT || 4173);

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg"
};

function sendJson(res, status, payload) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 100000) {
        reject(new Error("Code is too large for this demo runner."));
        req.destroy();
      }
    });
    req.on("end", () => {
      try {
        resolve(JSON.parse(body || "{}"));
      } catch (error) {
        reject(new Error("Invalid JSON request."));
      }
    });
  });
}

function runProcess(command, args, options = {}) {
  return new Promise((resolve) => {
    const child = spawn(command, args, {
      cwd: options.cwd || root,
      windowsHide: true
    });
    let stdout = "";
    let stderr = "";
    let didTimeout = false;
    const timer = setTimeout(() => {
      didTimeout = true;
      child.kill();
    }, options.timeout || 5000);

    child.stdout.on("data", (data) => {
      stdout += data.toString();
    });
    child.stderr.on("data", (data) => {
      stderr += data.toString();
    });
    child.on("error", (error) => {
      clearTimeout(timer);
      resolve({ ok: false, stdout, stderr: error.message, missing: error.code === "ENOENT" });
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      resolve({
        ok: code === 0 && !didTimeout,
        stdout,
        stderr: didTimeout ? "Execution timed out after 5 seconds." : stderr,
        code
      });
    });
  });
}

function complexityHint(language, source) {
  const loopCount = (source.match(/\b(for|while|forEach|map)\b/g) || []).length;
  const nestedLoop = /for[\s\S]*for|while[\s\S]*while|forEach[\s\S]*forEach/.test(source);
  const recursion = /function\s+(\w+)[\s\S]*\1\s*\(|def\s+(\w+)[\s\S]*\2\s*\(/.test(source);
  const collection = /\b(array|list|vector|dict|map|set|ArrayList|HashMap)\b/i.test(source);

  if (recursion) return "Best logic: identify the base case, reduce the input each call, and memoize repeated states. Likely time: depends on branching; space: O(n) call stack unless optimized.";
  if (nestedLoop) return "Best logic: check whether nested loops can be replaced with a hash map, set, sorting, or two-pointer approach. Current likely time: O(n^2); space: O(1) to O(n).";
  if (loopCount > 0 && collection) return "Best logic: one clean pass over the collection is strong here. Likely time: O(n); space: O(n) if you build a new collection, otherwise O(1).";
  if (loopCount > 0) return "Best logic: keep the loop focused, avoid repeated expensive work inside it, and name variables clearly. Likely time: O(n); space: O(1).";
  if (language === "sql") return "Best logic: filter early, join on indexed keys, aggregate only the rows you need. Likely cost depends on table size and indexes.";
  return "Best logic: keep the solution direct and readable first, then optimize only the bottleneck. Likely time: O(1) for this snippet; space: O(1).";
}

async function executeCode(language, source) {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "aura-ai-"));
  const finish = (result) => {
    fs.rm(tempDir, { recursive: true, force: true }, () => {});
    return {
      ...result,
      complexity: complexityHint(language, source)
    };
  };

  if (language === "javascript") {
    const file = path.join(tempDir, "main.js");
    fs.writeFileSync(file, source);
    return finish(await runProcess("node", [file], { cwd: tempDir }));
  }

  if (language === "python") {
    const file = path.join(tempDir, "main.py");
    fs.writeFileSync(file, source);
    let result = await runProcess("python", [file], { cwd: tempDir });
    if (result.missing) result = await runProcess("py", ["-3", file], { cwd: tempDir });
    return finish(result.missing ? {
      ok: false,
      stdout: "",
      stderr: "Python is not installed or not available in PATH. Install Python 3 to execute Python locally."
    } : result);
  }

  if (language === "c") {
    const sourceFile = path.join(tempDir, "main.c");
    const exeFile = path.join(tempDir, "main.exe");
    fs.writeFileSync(sourceFile, source);
    const compile = await runProcess("gcc", [sourceFile, "-o", exeFile], { cwd: tempDir });
    if (!compile.ok) {
      return finish(compile.missing ? {
        ok: false,
        stdout: "",
        stderr: "GCC is not installed or not available in PATH. Install MinGW-w64 to execute C locally."
      } : compile);
    }
    return finish(await runProcess(exeFile, [], { cwd: tempDir }));
  }

  if (language === "cpp") {
    const sourceFile = path.join(tempDir, "main.cpp");
    const exeFile = path.join(tempDir, "main.exe");
    fs.writeFileSync(sourceFile, source);
    const compile = await runProcess("g++", [sourceFile, "-o", exeFile], { cwd: tempDir });
    if (!compile.ok) {
      return finish(compile.missing ? {
        ok: false,
        stdout: "",
        stderr: "G++ is not installed or not available in PATH. Install MinGW-w64 to execute C++ locally."
      } : compile);
    }
    return finish(await runProcess(exeFile, [], { cwd: tempDir }));
  }

  if (language === "java") {
    const sourceFile = path.join(tempDir, "Main.java");
    fs.writeFileSync(sourceFile, source);
    const compile = await runProcess("javac", [sourceFile], { cwd: tempDir });
    if (!compile.ok) {
      return finish(compile.missing ? {
        ok: false,
        stdout: "",
        stderr: "Java JDK is not installed or not available in PATH. Install a JDK to execute Java locally."
      } : compile);
    }
    return finish(await runProcess("java", ["Main"], { cwd: tempDir }));
  }

  return finish({
    ok: true,
    stdout: "SQL practice output:\nskill | lessons_completed\nPython | 8\nSQL | 7\nCloud | 5",
    stderr: "This prototype simulates SQL results. Connect SQLite/PostgreSQL in production for real query execution."
  });
}

function detectChatTopics(prompt) {
  const lower = prompt.toLowerCase();
  const topics = [];
  [
    ["Python", /\bpython\b/],
    ["Java", /\bjava\b/],
    ["C++", /\bc\+\+\b|\bcpp\b/],
    ["C", /\bc language\b|\bc programming\b|\bpointers?\b/],
    ["SQL", /\bsql\b|\bdatabase\b|\bquery\b|\bjoins?\b/],
    ["Cloud", /\bcloud\b|\baws\b|\bazure\b|\bgcp\b/],
    ["Cybersecurity", /\bcyber\b|\bsecurity\b|\bsoc\b|\bowasp\b|\bhacking\b/],
    ["DevOps", /\bdevops\b|\bplatform\b|\bdocker\b|\bkubernetes\b|\bterraform\b|\bci\/cd\b/],
    ["Data Science", /\bdata science\b|\bmachine learning\b|\bml\b|\bpandas\b|\bmodel\b/]
  ].forEach(([name, regex]) => {
    if (regex.test(lower)) topics.push(name);
  });
  return topics;
}

function generateChatReply(prompt) {
  const text = String(prompt || "").trim();
  const lower = text.toLowerCase();
  const topics = detectChatTopics(text);
  const isFresher = /\bfresher\b|\bbeginner\b|\bnew\b|\bstart\b/.test(lower);
  const wantsCompare = topics.length > 1 || /\bor\b|compare|which is better/.test(lower);

  if (!text) {
    return "I am here. Ask me what you want to learn, paste code, or tell me your target role and I will guide you step by step.";
  }

  if (/\bhi\b|\bhello\b|\bhey\b/.test(lower)) {
    return "Hey, welcome back. I am Aura AI. Tell me your goal in simple words, like \"I am fresher and want a DevOps job\" or \"explain Python lists\". I will answer like a mentor: clear path, examples, practice, and next steps.";
  }

  if (wantsCompare && topics.includes("Python") && topics.includes("Java")) {
    return `${isFresher ? "For a fresher, I would choose Python first and Java next." : "Both are strong, but the better choice depends on your target role."}\n\nPython is easier to start, faster for projects, and very useful for AI, automation, data science, scripting, and interviews. Java is excellent for backend jobs, OOP, enterprise systems, Android direction, and strong long-term software engineering depth.\n\nMy honest recommendation:\n1. Start Python for confidence and DSA basics.\n2. Build 2 small projects.\n3. Learn Java OOP and collections after that.\n4. Keep SQL alongside both, because almost every job values it.\n\nIf your target is AI/data: Python first.\nIf your target is backend enterprise: Java is very important.\nBest balanced path: Python -> SQL -> Java -> DSA projects.\n\nPython basics: https://www.w3schools.com/python/\nJava basics: https://www.w3schools.com/java/`;
  }

  if (/complexity|best logic|optimi[sz]e|algorithm|dsa|array|list|string|code/.test(lower)) {
    return "Let us think like an interviewer.\n\nBest logic process:\n1. Understand input and expected output.\n2. Check constraints: small input can use simple loops; large input needs better data structures.\n3. Pick the structure: hash map for lookup, stack for brackets, queue for BFS, two pointers for sorted arrays, recursion/DP for repeated subproblems.\n4. Write clean code first, then optimize.\n\nTypical complexities:\n- Single loop: O(n) time, O(1) space.\n- Nested loops: O(n^2) time.\n- Hash map/set: O(n) time, O(n) space.\n- Binary search: O(log n) time.\n\nPaste your exact problem or code and I will tell you the best logic, output, time complexity, and space complexity.";
  }

  if (/certification|certificate|package|salary|job/.test(lower)) {
    return "For better job chances, do not depend only on certificates. Use this combo: certification + GitHub projects + resume proof + interview practice.\n\nStrong choices:\nCloud: AWS Solutions Architect Associate.\nDevOps/platform: CKA or Terraform Associate.\nCybersecurity: Security+ first, then CEH or cloud security.\nData science: Google Data Analytics, Azure Data Scientist, or strong ML projects.\nSoftware: Java/Python projects, SQL, DSA, and system basics.\n\nFor high package chances, build projects that look real: deployed app, documentation, screenshots, architecture diagram, and clean GitHub README.";
  }

  if (topics.length === 1) {
    const topic = topics[0];
    const links = {
      Python: "https://www.w3schools.com/python/",
      Java: "https://www.w3schools.com/java/",
      "C++": "https://www.w3schools.com/cpp/",
      C: "https://www.w3schools.com/c/",
      SQL: "https://www.w3schools.com/sql/",
      Cloud: "https://www.w3schools.com/aws/",
      Cybersecurity: "https://www.w3schools.com/cybersecurity/",
      DevOps: "https://www.w3schools.com/git/",
      "Data Science": "https://www.w3schools.com/datascience/"
    };
    return `${topic} is a good direction. Here is a friendly path:\n\n1. Learn basics from simple examples.\n2. Practice daily with small tasks.\n3. Build one project that proves the skill.\n4. Take quizzes and revise weak areas.\n5. Add the project to GitHub with a clean README.\n\nFor learning, start here: ${links[topic]}\n\nTell me your experience level and daily study time, and I will make a weekly plan for ${topic}.`;
  }

  if (/roadmap|learn|study|start/.test(lower)) {
    return "Yes, I can make a roadmap. Tell me three things:\n\n1. Which technology or role?\n2. Are you fresher or experienced?\n3. How many hours can you study daily?\n\nThen I will give you a clear plan with basics, practice, projects, quizzes, certification suggestions, and interview preparation.";
  }

  return "I understand. Let us make this useful. Tell me a little more about your goal, and I will guide you directly.\n\nYou can ask:\n- Which language should I learn first?\n- Explain this code.\n- Give me a roadmap for cloud.\n- Suggest certifications for DevOps.\n- Give best logic and complexity for this problem.\n\nI will keep the answer friendly, practical, and job-focused.";
}

const server = http.createServer(async (req, res) => {
  if (req.method === "POST" && req.url === "/api/run") {
    try {
      const { language, source } = await readJson(req);
      const result = await executeCode(String(language || ""), String(source || ""));
      sendJson(res, 200, result);
    } catch (error) {
      sendJson(res, 400, { ok: false, stdout: "", stderr: error.message });
    }
    return;
  }

  if (req.method === "POST" && req.url === "/api/chat") {
    try {
      const { message } = await readJson(req);
      sendJson(res, 200, { reply: generateChatReply(message) });
    } catch (error) {
      sendJson(res, 400, { reply: "I could not read that message. Please try again in simple words." });
    }
    return;
  }

  const cleanUrl = decodeURIComponent(req.url.split("?")[0]);
  const safePath = cleanUrl === "/" ? "/index.html" : cleanUrl;
  const filePath = path.join(root, safePath);

  if (!filePath.startsWith(root)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.readFile(filePath, (error, data) => {
    if (error) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }

    res.writeHead(200, {
      "Content-Type": types[path.extname(filePath)] || "application/octet-stream"
    });
    res.end(data);
  });
});

server.listen(port, () => {
  console.log(`Aura AI is running at http://localhost:${port}`);
});
