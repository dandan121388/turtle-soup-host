import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { puzzles } from "./puzzles-data.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const port = Number(process.env.PORT || 5190);
const apiKey = process.env.OPENAI_API_KEY || "";
const model = process.env.OPENAI_MODEL || "gpt-5.2";
const puzzleMap = new Map(puzzles.map((puzzle) => [puzzle.id, puzzle]));
const allCategories = [...new Set(puzzles.flatMap((puzzle) => puzzle.categories))];

const mimeTypes = new Map([
  [".html", "text/html; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".svg", "image/svg+xml"],
  [".png", "image/png"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".webp", "image/webp"],
  [".ico", "image/x-icon"],
]);

function sendJson(res, status, data) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type,Authorization",
  });
  res.end(JSON.stringify(data));
}

function sendText(res, status, text) {
  res.writeHead(status, { "Content-Type": "text/plain; charset=utf-8" });
  res.end(text);
}

async function readJson(req) {
  let body = "";
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 200_000) throw new Error("Request body is too large.");
  }
  return body ? JSON.parse(body) : {};
}

function getOutputText(response) {
  if (response.output_text) return response.output_text;
  return (response.output || [])
    .flatMap((item) => item.content || [])
    .map((content) => content.text || content.output_text || "")
    .join("\n")
    .trim();
}

function parseJsonObject(text) {
  try {
    return JSON.parse(text);
  } catch {
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("AI response did not contain JSON.");
    return JSON.parse(match[0]);
  }
}

function normalizeAnswer(answer) {
  const raw = String(answer || "").trim().toLowerCase();
  if (raw === "是" || raw === "yes") return "是";
  if (raw === "不是" || raw === "no") return "不是";
  if (raw === "是或不是" || raw.includes("yes or no") || raw.includes("unclear")) return "是或不是";
  if (raw.includes("不是")) return "不是";
  if (raw.includes("是或不是")) return "是或不是";
  if (raw.includes("是")) return "是";
  return "是或不是";
}

function publicFacts(facts = []) {
  return facts.map((fact) => ({
    id: fact.id,
    answer: fact.answer,
    required: Boolean(fact.required),
    keywords: fact.keywords || [],
    solveTerms: fact.solveTerms || [],
    contradictions: fact.contradictions || [],
  }));
}

function publicPuzzleSummary(puzzle) {
  return {
    id: puzzle.id,
    title: puzzle.title,
    difficulty: puzzle.difficulty,
    categories: puzzle.categories,
    preview: puzzle.preview,
  };
}

function publicPuzzleDetail(puzzle) {
  return {
    ...publicPuzzleSummary(puzzle),
    surface: puzzle.surface,
    requiredFactCount: puzzle.facts.filter((fact) => fact.required).length,
  };
}

function findPuzzle(id) {
  return puzzleMap.get(String(id || ""));
}

function dayKey(date = new Date()) {
  return date.toISOString().slice(0, 10).replaceAll("-", "");
}

function pickPuzzle(list, seedText = dayKey()) {
  const candidates = list.length ? list : puzzles;
  const seed = [...seedText].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return candidates[seed % candidates.length];
}

function scoreFact(text, fact) {
  const normalizedText = normalizeText(text);
  const terms = [...(fact.keywords || []), ...(fact.solveTerms || [])];
  let score = 0;

  terms.forEach((term) => {
    if (normalizedText.includes(normalizeText(term))) score += String(term).length > 1 ? 2 : 1;
  });

  return score;
}

function normalizeText(text) {
  return String(text)
    .toLowerCase()
    .replace(/[，。！？、,.!?;；:："'“”‘’（）()\s]/g, "");
}

function ruleAnswerQuestion(puzzle, question) {
  const matches = puzzle.facts
    .map((fact) => ({ fact, score: scoreFact(question, fact) }))
    .filter((match) => match.score > 0)
    .sort((a, b) => b.score - a.score);

  if (!matches.length) return { answer: "是或不是", factIds: [] };

  const bestScore = matches[0].score;
  const bestMatches = matches.filter((match) => match.score === bestScore);
  const answerSet = new Set(bestMatches.map((match) => match.fact.answer));
  const factIds = bestMatches.filter((match) => match.fact.required).map((match) => match.fact.id);

  return {
    answer: answerSet.size > 1 ? "是或不是" : matches[0].fact.answer,
    factIds,
  };
}

function ruleJudgeStory(puzzle, story) {
  const normalizedStory = normalizeText(story);
  const requiredFacts = puzzle.facts.filter((fact) => fact.required);
  let missing = 0;
  let contradictions = 0;

  requiredFacts.forEach((fact) => {
    const terms = [...(fact.keywords || []), ...(fact.solveTerms || [])].map(normalizeText);
    const covered = terms.some((term) => term && normalizedStory.includes(term));
    if (!covered) missing += 1;

    (fact.contradictions || []).map(normalizeText).forEach((term) => {
      if (term && normalizedStory.includes(term)) contradictions += 1;
    });
  });

  const errors = missing + contradictions;
  const allowedErrors = Math.max(1, Math.floor(requiredFacts.length * 0.22));
  return {
    errors,
    win: errors <= allowedErrors && contradictions === 0,
  };
}

async function callOpenAI({ instructions, userPayload, maxOutputTokens = 320 }) {
  if (!apiKey) {
    const error = new Error("OPENAI_API_KEY is not configured.");
    error.status = 503;
    throw error;
  }

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      max_output_tokens: maxOutputTokens,
      input: [
        {
          role: "developer",
          content: [{ type: "input_text", text: instructions }],
        },
        {
          role: "user",
          content: [{ type: "input_text", text: JSON.stringify(userPayload) }],
        },
      ],
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    const error = new Error(`OpenAI request failed: ${response.status} ${detail}`);
    error.status = 502;
    throw error;
  }

  return parseJsonObject(getOutputText(await response.json()));
}

async function handleHost(req, res) {
  const body = await readJson(req);
  const { puzzleId, question, discoveredFactIds = [], language = "zh-CN" } = body;
  const puzzle = findPuzzle(puzzleId);
  if (!puzzle || !question) return sendJson(res, 400, { error: "Missing puzzle or question." });

  if (!apiKey) {
    return sendJson(res, 200, {
      ...ruleAnswerQuestion(puzzle, question),
      source: "rule",
    });
  }

  let result;
  try {
    result = await callOpenAI({
      maxOutputTokens: 220,
      instructions: [
        "你是海龟汤游戏主持人。",
        "玩家只能问可用 是 / 不是 / 是或不是 回答的问题。",
        "你必须严格根据汤底和关键事实回答，不解释，不补充线索。",
        "若问题与汤底明确一致，answer 为 是；明确矛盾，answer 为 不是；条件不清、部分正确、无法判断或范围太宽，answer 为 是或不是。",
        "factIds 只返回玩家这次问题已经接近或命中的 required 关键事实 id。",
        "只输出 JSON，格式为 {\"answer\":\"是|不是|是或不是\",\"factIds\":[\"fact-id\"]}。",
      ].join("\n"),
      userPayload: {
        language,
        question,
        discoveredFactIds,
        puzzle: {
          title: puzzle.title,
          surface: puzzle.surface,
          solution: puzzle.solution,
          facts: publicFacts(puzzle.facts),
        },
      },
    });
  } catch (error) {
    return sendJson(res, 200, {
      ...ruleAnswerQuestion(puzzle, question),
      source: "rule-fallback",
      warning: error.message,
    });
  }

  const knownFactIds = new Set((puzzle.facts || []).map((fact) => fact.id));
  const factIds = Array.isArray(result.factIds)
    ? result.factIds.filter((id) => knownFactIds.has(id))
    : [];

  sendJson(res, 200, {
    answer: normalizeAnswer(result.answer),
    factIds,
    source: "ai",
  });
}

async function handleJudge(req, res) {
  const body = await readJson(req);
  const { puzzleId, story, language = "zh-CN" } = body;
  const puzzle = findPuzzle(puzzleId);
  if (!puzzle || !story) return sendJson(res, 400, { error: "Missing puzzle or story." });

  if (!apiKey) {
    const result = ruleJudgeStory(puzzle, story);
    return sendJson(res, 200, {
      ...result,
      solution: result.win ? puzzle.solution : "",
      source: "rule",
    });
  }

  const requiredFacts = publicFacts(puzzle.facts).filter((fact) => fact.required);
  let result;
  try {
    result = await callOpenAI({
      maxOutputTokens: 260,
      instructions: [
        "你是海龟汤游戏裁判。",
        "比较玩家提交的完整故事与汤底。只判断，不泄露正确答案。",
        "errors 表示玩家故事里的重大错误、矛盾、关键事实缺漏总数。",
        "当大部分逻辑通顺、重点事实已推理出来、且没有重大矛盾时 win 为 true。",
        "只输出 JSON，格式为 {\"win\":true,\"errors\":0}。",
      ].join("\n"),
      userPayload: {
        language,
        story,
        puzzle: {
          title: puzzle.title,
          surface: puzzle.surface,
          solution: puzzle.solution,
          requiredFacts,
        },
      },
    });
  } catch (error) {
    const fallback = ruleJudgeStory(puzzle, story);
    return sendJson(res, 200, {
      ...fallback,
      solution: fallback.win ? puzzle.solution : "",
      source: "rule-fallback",
      warning: error.message,
    });
  }

  const errors = Math.max(0, Math.min(99, Number.parseInt(result.errors, 10) || 0));
  const win = Boolean(result.win) && errors <= Math.max(1, Math.floor(requiredFacts.length * 0.28));
  sendJson(res, 200, {
    win,
    errors,
    solution: win ? puzzle.solution : "",
    source: "ai",
  });
}

async function handleReveal(req, res) {
  const body = await readJson(req);
  const puzzle = findPuzzle(body.puzzleId);
  if (!puzzle) return sendJson(res, 404, { error: "Puzzle not found." });
  sendJson(res, 200, { solution: puzzle.solution });
}

function handlePuzzleCatalog(req, res, url) {
  const category = url.searchParams.get("category");
  const difficulty = url.searchParams.get("difficulty");
  const keyword = normalizeText(url.searchParams.get("q") || "");
  const filtered = puzzles.filter((puzzle) => {
    const matchesCategory = !category || puzzle.categories.includes(category);
    const matchesDifficulty = !difficulty || puzzle.difficulty === difficulty;
    const searchText = normalizeText(`${puzzle.title}${puzzle.preview}${puzzle.categories.join("")}${puzzle.difficulty}`);
    const matchesKeyword = !keyword || searchText.includes(keyword);
    return matchesCategory && matchesDifficulty && matchesKeyword;
  });

  sendJson(res, 200, {
    puzzles: filtered.map(publicPuzzleSummary),
    categories: allCategories,
    difficulties: [...new Set(puzzles.map((puzzle) => puzzle.difficulty))],
    dailyId: pickPuzzle(puzzles).id,
  });
}

function handlePuzzleDetail(res, id) {
  const puzzle = findPuzzle(id);
  if (!puzzle) return sendJson(res, 404, { error: "Puzzle not found." });
  sendJson(res, 200, publicPuzzleDetail(puzzle));
}

function handleRandomPuzzle(res, url) {
  const category = url.searchParams.get("category");
  const candidates = category ? puzzles.filter((puzzle) => puzzle.categories.includes(category)) : puzzles;
  sendJson(res, 200, publicPuzzleSummary(pickPuzzle(candidates, `${Date.now()}${Math.random()}`)));
}

async function serveStatic(req, res, url) {
  const pathname = decodeURIComponent(url.pathname);
  const safePath = pathname === "/" ? "/index.html" : pathname;
  const extension = path.extname(safePath).toLowerCase();

  if (!mimeTypes.has(extension) || safePath.includes("server.mjs")) {
    return sendText(res, 404, "Not found");
  }

  const filePath = path.resolve(__dirname, `.${safePath}`);
  if (!filePath.startsWith(__dirname)) return sendText(res, 403, "Forbidden");

  try {
    const content = await readFile(filePath);
    res.writeHead(200, { "Content-Type": mimeTypes.get(extension) });
    res.end(content);
  } catch {
    sendText(res, 404, "Not found");
  }
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);

  try {
    if (req.method === "OPTIONS" && url.pathname.startsWith("/api/")) {
      return sendJson(res, 204, {});
    }

    if (req.method === "GET" && url.pathname === "/api/health") {
      return sendJson(res, 200, {
        ok: true,
        aiEnabled: Boolean(apiKey),
        model,
        puzzleCount: puzzles.length,
      });
    }

    if (req.method === "GET" && url.pathname === "/api/puzzles") {
      return handlePuzzleCatalog(req, res, url);
    }

    if (req.method === "GET" && url.pathname === "/api/random") {
      return handleRandomPuzzle(res, url);
    }

    if (req.method === "GET" && url.pathname.startsWith("/api/puzzles/")) {
      return handlePuzzleDetail(res, decodeURIComponent(url.pathname.replace("/api/puzzles/", "")));
    }

    if (req.method === "POST" && url.pathname === "/api/host") {
      return await handleHost(req, res);
    }

    if (req.method === "POST" && url.pathname === "/api/judge") {
      return await handleJudge(req, res);
    }

    if (req.method === "POST" && url.pathname === "/api/reveal") {
      return await handleReveal(req, res);
    }

    if (req.method === "GET" || req.method === "HEAD") {
      return await serveStatic(req, res, url);
    }

    sendText(res, 405, "Method not allowed");
  } catch (error) {
    const status = error.status || 500;
    sendJson(res, status, { error: error.message || "Server error" });
  }
});

server.listen(port, () => {
  console.log(`Turtle Soup AI server running at http://127.0.0.1:${port}`);
  console.log(apiKey ? `AI enabled with ${model}` : "AI disabled: OPENAI_API_KEY is not configured.");
});
