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
