import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const catalog = JSON.parse(await readFile("docs/catalog.json", "utf8"));
const manifest = JSON.parse(await readFile("docs/downloads/manifest.json", "utf8"));

test("catalog contains 42 unique projects", () => {
  assert.equal(catalog.length, 42);
  assert.equal(new Set(catalog.map(project => project.slug)).size, 42);
});

test("downloads agree with the published manifest", async () => {
  for (const entry of [manifest.sharedSkillPack, ...Object.values(manifest.plugins)]) {
    const bytes = await readFile("docs/" + entry.package);
    assert.equal(bytes.length, entry.bytes);
    assert.equal(createHash("sha256").update(bytes).digest("hex"), entry.sha256);
  }
});

const client = new Client({ name: "fezi-catalog-tests", version: "1.0.0" });
test("SDK client discovers tools and retrieves all 42 Agent Skills", async t => {
  t.after(() => client.close());
  await client.connect(new StdioClientTransport({ command: process.execPath, args: ["mcp/stdio.mjs"] }));
  const { tools } = await client.listTools();
  assert.ok(tools.some(tool => tool.name === "read_skill"));
  for (const project of catalog) {
    await t.test(project.name, async () => {
      const expectedPath = "plugins/" + project.slug + "/SKILL.md";
      const lookup = await client.callTool({ name: "plugin_skills", arguments: { slug: project.slug } });
      assert.equal(lookup.isError, undefined);
      assert.equal(JSON.parse(lookup.content[0].text).projectSkill, expectedPath);
      const response = await client.callTool({ name: "read_skill", arguments: { path: expectedPath } });
      assert.equal(response.isError, undefined);
      const skill = JSON.parse(response.content[0].text).content;
      assert.match(skill, new RegExp("^---\\nname: " + project.slug + "\\ndescription: "));
      assert.ok(skill.includes(project.examplePrompt));
      assert.match(skill, /## Acceptance criteria/);
      assert.ok((await readFile("docs/" + project.logo)).length > 0);
    });
  }
  const rejected = await client.callTool({ name: "read_skill", arguments: { path: "../package.json" } });
  assert.equal(rejected.isError, true);
});
