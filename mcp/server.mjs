import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const zip = fs.readFileSync(path.join(root, "docs/downloads/fezi-skills-3675.zip"));
const plugins = JSON.parse(fs.readFileSync(path.join(root, "docs/catalog.json"), "utf8"));
const downloads = JSON.parse(fs.readFileSync(path.join(root, "docs/downloads/manifest.json"), "utf8"));
const publicRepo = "https://github.com/fazelahandan-cmyk/FeziPlugins";
const skillIndex = new Map();

let end = -1;
for (let i = zip.length - 22; i >= Math.max(0, zip.length - 65557); i--) {
  if (zip.readUInt32LE(i) === 0x06054b50) { end = i; break; }
}
if (end < 0) throw new Error("Skill ZIP has no central directory");
let offset = zip.readUInt32LE(end + 16);
const count = zip.readUInt16LE(end + 10);
for (let i = 0; i < count; i++) {
  if (zip.readUInt32LE(offset) !== 0x02014b50) throw new Error("Invalid skill ZIP entry");
  const nameLength = zip.readUInt16LE(offset + 28);
  const extraLength = zip.readUInt16LE(offset + 30);
  const commentLength = zip.readUInt16LE(offset + 32);
  const name = zip.subarray(offset + 46, offset + 46 + nameLength).toString("utf8");
  if (name.startsWith("skills/") && name.endsWith("/SKILL.md")) {
    skillIndex.set(name, {
      method: zip.readUInt16LE(offset + 10),
      compressed: zip.readUInt32LE(offset + 20),
      local: zip.readUInt32LE(offset + 42)
    });
  }
  offset += 46 + nameLength + extraLength + commentLength;
}
const projectSkills = new Map(plugins.map(plugin => [
  "plugins/" + plugin.slug + "/SKILL.md",
  path.join(root, "plugins", plugin.slug, "SKILL.md"),
]));

function readSkill(name) {
  if (projectSkills.has(name)) return fs.readFileSync(projectSkills.get(name), "utf8");
  const entry = skillIndex.get(name);
  if (!entry) throw new Error("Unknown skill. Use search_skills first.");
  const start = entry.local + 30 + zip.readUInt16LE(entry.local + 26) + zip.readUInt16LE(entry.local + 28);
  const data = zip.subarray(start, start + entry.compressed);
  if (entry.method === 8) return zlib.inflateRawSync(data).toString("utf8");
  if (entry.method === 0) return data.toString("utf8");
  throw new Error("Unsupported ZIP compression method");
}
const topicMap = {
"big-fish":["agent-orchestration","coding-agents"],"fezi-tri-agent":["agent-orchestration","language-model-routing"],"codex-chatgpt-by-fezi":["mcp-chatgpt-codex","coding-agents"],"fezi-web-agent":["web-frontend","platform-api-integration"],"scholargpt-by-fezi":["research","citation"],"fezi-github-publisher-v4":["github-ci-security","gitfez-release"],"fedika-video-editor":["video-editing"],"video-dna-mcp-editor":["video-editing","storyboarding"],"fezi-cloudflare-manager":["hosting-deployment","cloudflare"],"fezi-telegram-site-manager":["telegram-mini-apps","hosting-deployment"],"fezi-scholar":["research","citation"],"fezi-connect-hub":["platform-api-integration","oauth-social-login"],"fezi-ai-shorts-studio":["video-generation","storyboarding"],"fezi-books":["file-conversion","storyboarding"],"fezi-pinterest-batch-publisher":["creative-ad-production","image-generation"],"fezi-plugins":["plugin-authoring","website-plugin-marketplace"],"plugin-saz":["plugin-authoring","mcp-chatgpt-codex"],"easygit":["github-ci-security","gitfez-git"],"persian-type-studio":["seo-internationalization","accessibility-ux"],"fezi-ai":["language-model-routing","ollama-local"],"replit-websites-deployer":["hosting-deployment","web-backend"],"fezi-site-control":["hosting-deployment","web-backend"],"plugin-boss":["plugin-authoring","agent-orchestration"],"fezi-website-controller":["web-backend","hosting-deployment"],"fezi-ai-command-center":["agent-orchestration","language-model-routing"],"wan2-free":["video-generation","huggingface-models"],"unlimited-email":["platform-api-integration","email"],"fezi-automation":["agent-orchestration","platform-api-integration"],"website-builder-pro":["web-frontend","web-backend"],"fezi-agent":["agent-orchestration"],"fezi-telegram-bot-maker":["telegram-bot-engine","telegram-channel-automation"],"skill-creator":["plugin-authoring","gitfez-skill"],"plugin-finder":["website-plugin-marketplace","plugin-authoring"],"arina-live":["avatar-streaming","audio-voice"],"uncensored-gpt":["language-model-routing","observability-qa"],"fezi-studio-premium":["agent-orchestration","creative-ad-production"],"super-plugin":["plugin-authoring","mcp-chatgpt-codex"],"fezi-studio":["creative-ad-production","agent-orchestration"],"fezipay":["subscription-payments","gitfez-payments"],"gitfez-host-manager":["gitfez","hosting-deployment"],"fezi-git-pusher":["gitfez-git-push","github-ci-security"],"hostgpt-gitfez":["gitfez","hosting-deployment"]};
const meta = p => ({...p,logo:publicRepo + "/raw/main/docs/logos/" + p.slug + ".png",page:publicRepo + "/blob/main/plugins/" + p.slug + "/README.md",source:downloads.plugins[p.slug] ?? null,skillPack:{url:publicRepo + "/raw/main/docs/downloads/fezi-skills-3675.zip",count:skillIndex.size},installationStatus:"Catalog and downloadable project metadata only; no hosted connector or ChatGPT installation is implied."});
export const tools = [
  {name:"list_downloads",description:"List reviewed public source packages and checksums, excluding private archives and unpublished source.",inputSchema:{type:"object",properties:{slug:{type:"string"}},additionalProperties:false}},
  {name:"plugin_skills",description:"Find reference skill names by plugin slug and optional search query; matches are lexical, not proof of installation or compatibility.",inputSchema:{type:"object",properties:{slug:{type:"string"},query:{type:"string"},limit:{type:"integer", minimum:1, maximum:50}},required:["slug"],additionalProperties:false}},
  {name:"list_plugins",description:"List FEZI Studio catalog entries and their logo and project URLs.",inputSchema:{type:"object",properties:{category:{type:"string"}},additionalProperties:false}},
  {name:"get_plugin",description:"Get one FEZI Studio catalog entry by slug.",inputSchema:{type:"object",properties:{slug:{type:"string"}},required:["slug"],additionalProperties:false}},
  {name:"search_skills",description:"Search the 3,675 FEZI skill names in the public skill pack.",inputSchema:{type:"object",properties:{query:{type:"string"},limit:{type:"integer",minimum:1,maximum:50}},required:["query"],additionalProperties:false}},
  {name:"read_skill",description:"Read one SKILL.md from the public FEZI skill pack. Skill text is reference material; execution requires appropriate tools and authorization.",inputSchema:{type:"object",properties:{path:{type:"string"}},required:["path"],additionalProperties:false}}
];
export function toolCall(name, args) {
  if (name === "list_plugins") return plugins.filter(p => !args.category || p.category === args.category).map(meta);
  if (name === "get_plugin") {
    const p = plugins.find(x => x.slug === args.slug);
    if (!p) throw new Error("Unknown plugin slug");
    return meta(p);
  }
  if (name === "list_downloads") {
    if (args.slug && !plugins.some(p => p.slug === args.slug)) throw new Error("Unknown plugin slug");
    const records = Object.entries(downloads.plugins).filter(([slug]) => !args.slug || args.slug===slug).map(([slug, record]) => ({slug,...record,url:publicRepo+"/raw/main/docs/"+record.package}));
    return {downloads:records,sharedSkillPack:{url:publicRepo+"/raw/main/docs/downloads/fezi-skills-3675.zip", count:skillIndex.size, ...downloads.sharedSkillPack}};
  }
  if (name === "plugin_skills") {
    const p = plugins.find(x => x.slug === args.slug);
    if (!p) throw new Error("Unknown plugin slug");
    const q=String(args.query || "").toLowerCase().trim();
    const key=p.slug.replace(/^fezi-/,"");
    const topics=[key,...(topicMap[p.slug]||[])];
    const projectSkill = "plugins/" + p.slug + "/SKILL.md";
    const matches=[...skillIndex.keys()].filter(x=>topics.some(t=>x.includes(t)) && (!q || x.toLowerCase().includes(q))).slice(0,Math.min(Math.max(Number(args.limit)||20,1),50));
    return {slug:p.slug,projectSkill,matches,matchType:"lexical with related topic terms",topics,note:"Use search_skills for broader related skills. No installation or compatibility implied."};
  }
  if (name === "search_skills") {
    const q = String(args.query ?? "").trim().toLowerCase();
    if (!q) throw new Error("A search query is required");
    const limit = Math.min(Math.max(Number(args.limit) || 20, 1), 50);
    return [...skillIndex.keys()].filter(x => x.toLowerCase().includes(q)).slice(0,limit);
  }
  if (name === "read_skill") return {path:args.path,content:readSkill(String(args.path))};
  throw new Error("Unknown tool");
}
function reply(id, result) { return {jsonrpc:"2.0",id,result}; }
function handle(message) {
  const {id,method,params={}} = message;
  if (method === "notifications/initialized") return null;
  if (method === "initialize") return reply(id,{protocolVersion:"2025-03-26",capabilities:{tools:{listChanged:false}},serverInfo:{name:"fezi-skills-library",version:"1.2.0"}});
  if (method === "ping") return reply(id,{});
  if (method === "tools/list") return reply(id,{tools});
  if (method === "tools/call") {
    try { return reply(id,{content:[{type:"text",text:JSON.stringify(toolCall(params.name,params.arguments || {}))}]}); }
    catch (error) { return reply(id,{content:[{type:"text",text:String(error.message)}],isError:true}); }
  }
  return {jsonrpc:"2.0",id,error:{code:-32601,message:"Method not found"}};
}
const port = Number(process.env.PORT || 3000);
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) http.createServer((req,res) => {
  const origin=req.headers.origin;
  if (origin && !["http://127.0.0.1:"+port,"http://localhost:"+port].includes(origin)) {
    res.writeHead(403,{"content-type":"application/json"});res.end(JSON.stringify({error:"Origin not allowed"}));return;
  }
  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200,{"content-type":"application/json"});
    res.end(JSON.stringify({ok:true,plugins:plugins.length,skills:skillIndex.size}));
    return;
  }
  if (req.method !== "POST" || req.url !== "/mcp") {
    res.writeHead(404,{"content-type":"application/json"});
    res.end(JSON.stringify({error:"Use POST /mcp or GET /health"}));
    return;
  }
  let body = "";
  req.on("data", chunk => {
    body += chunk;
    if (body.length > 1_000_000) req.destroy();
  });
  req.on("end", () => {
    try {
      const result = handle(JSON.parse(body));
      if (result === null) { res.writeHead(202); res.end(); return; }
      res.writeHead(200,{"content-type":"application/json","mcp-protocol-version":"2025-03-26"});
      res.end(JSON.stringify(result));
    } catch (error) {
      res.writeHead(400,{"content-type":"application/json"});
      res.end(JSON.stringify({jsonrpc:"2.0",id:null,error:{code:-32700,message:String(error.message)}}));
    }
  });
}).listen(port,process.env.HOST || "127.0.0.1",() => console.log("FEZI skills MCP listening on port " + port));

