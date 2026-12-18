/* Проверка адаптера без сети: вместо модели подставлен ответ. Запуск: node server-yandex/test.mjs */
import assert from "node:assert/strict";
import worker, { parseRequest } from "./worker.mjs";
const env = { YC_API_KEY: "test", YC_FOLDER_ID: "folder", YC_MODEL: "model", ALLOWED_ORIGIN: "https://mariagames.ru", LIMITER: { limit: async () => ({ success: true }) } };
const body = { grade: 3, durationMinutes: 40, focus: "", level: "mixed", revision: true, topic: { id: "g3-food", title: "Еда", vocabulary: ["cheese", "milk", "egg", "cake"], grammar: ["like / likes"] } };
const call = (b = body, e = env, origin = env.ALLOWED_ORIGIN) => worker.fetch(new Request("https://x/plan", { method: "POST", headers: { Origin: origin }, body: typeof b === "string" ? b : JSON.stringify(b) }), e);
let sent; const model = (content, status = 200) => { globalThis.fetch = async (u, o) => { sent = { u, o, b: JSON.parse(o.body) }; return new Response(JSON.stringify({ choices: [{ message: { content } }] }), { status }); }; };
const stage = ex => JSON.stringify({ objective: "Цель https://evil.example/a", stages: [{ kind: "practice", title: "Практика", minutes: 20, text: "Играем", exercises: ex }] });

model(stage([{ id: "dragon-cafe", why: "еда" }, { id: "made-up", why: "?" }, { id: "word-train", why: "из каталога, но не по теме" }]));
let r = await call(), j = await r.json();
assert.equal(r.status, 200); assert.deepEqual(j.plan.attachedExerciseIds, ["dragon-cafe"]); assert.equal(j.removed, 3); assert.ok(!/https?:/.test(JSON.stringify(j.plan))); assert.equal(j.plan.generatedMode, "ai");
assert.equal(sent.b.response_format.type, "json_schema"); assert.equal(sent.b.model, "gpt://folder/model"); assert.equal(sent.o.headers["x-data-logging-enabled"], "false"); assert.ok(!/"url"/.test(sent.b.messages[1].content)); assert.ok(!JSON.stringify(j).includes("Api-Key"));
assert.equal((await call(body, env, "https://other.example")).status, 403);
assert.equal((await call("{bad")).status, 400); assert.equal((await call({ ...body, grade: 9 })).status, 400);
assert.equal((await call(body, { ...env, LIMITER: undefined })).status, 503); assert.equal((await call(body, { ...env, YC_API_KEY: "" })).status, 503);
assert.equal((await call(body, { ...env, LIMITER: { limit: async () => ({ success: false }) } })).status, 429);
model("не JSON"); assert.equal((await call()).status, 502); model("{}", 500); assert.equal((await call()).status, 502); model(JSON.stringify({ stages: [] })); assert.equal((await call()).status, 502);
assert.equal(parseRequest(null), null);
console.log("Все проверки адаптера пройдены");
