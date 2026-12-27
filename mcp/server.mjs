import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const zip = fs.readFileSync(path.join(root, "docs/downloads/fezi-skills-3675.zip"));
const plugins = JSON.parse(fs.readFileSync(path.join(root, "docs/catalog.json"), "utf8"));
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
function readSkill(name) {
  const entry = skillIndex.get(name);
  if (!entry) throw new Error("Unknown skill. Use search_skills first.");
  const start = entry.local + 30 + zip.readUInt16LE(entry.local + 26) + zip.readUInt16LE(entry.local + 28);
  const data = zip.subarray(start, start + entry.compressed);
  if (entry.method === 8) return zlib.inflateRawSync(data).toString("utf8");
  if (entry.method === 0) return data.toString("utf8");
  throw new Error("Unsupported ZIP compression method");
}
const tools = [
  {name:"list_plugins",description:"List FEZI Studio catalog entries and their logo and project URLs.",inputSchema:{type:"object",properties:{category:{type:"string"}},additionalProperties:false}},
  {name:"get_plugin",description:"Get one FEZI Studio catalog entry by slug.",inputSchema:{type:"object",properties:{slug:{type:"string"}},required:["slug"],additionalProperties:false}},
  {name:"search_skills",description:"Search the 3,675 FEZI skill names in the public skill pack.",inputSchema:{type:"object",properties:{query:{type:"string"},limit:{type:"integer",minimum:1,maximum:50}},required:["query"],additionalProperties:false}},
  {name:"read_skill",description:"Read one SKILL.md from the public FEZI skill pack. Skill text is reference material; execution requires appropriate tools and authorization.",inputSchema:{type:"object",properties:{path:{type:"string"}},required:["path"],additionalProperties:false}}
];
function toolCall(name, args) {
  if (name === "list_plugins") return plugins.filter(p => !args.category || p.category === args.category).map(p => ({name:p.name,slug:p.slug,category:p.category,logo:publicRepo + "/raw/main/docs/logos/" + p.slug + ".png",page:publicRepo + "/blob/main/plugins/" + p.slug + "/README.md"}));
  if (name === "get_plugin") {
    const p = plugins.find(x => x.slug === args.slug);
    if (!p) throw new Error("Unknown plugin slug");
    return {...p,logo:publicRepo + "/raw/main/docs/logos/" + p.slug + ".png",page:publicRepo + "/blob/main/plugins/" + p.slug + "/README.md"};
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
  if (method === "initialize") return reply(id,{protocolVersion:"2025-03-26",capabilities:{tools:{listChanged:false}},serverInfo:{name:"fezi-skills-library",version:"1.0.0"}});
  if (method === "ping") return reply(id,{});
  if (method === "tools/list") return reply(id,{tools});
  if (method === "tools/call") {
    try { return reply(id,{content:[{type:"text",text:JSON.stringify(toolCall(params.name,params.arguments || {}))}]}); }
    catch (error) { return reply(id,{content:[{type:"text",text:String(error.message)}],isError:true}); }
  }
  return {jsonrpc:"2.0",id,error:{code:-32601,message:"Method not found"}};
}
const port = Number(process.env.PORT || 3000);
http.createServer((req,res) => {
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
}).listen(port,"0.0.0.0",() => console.log("FEZI skills MCP listening on port " + port));
