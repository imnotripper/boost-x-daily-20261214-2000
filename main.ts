// Boost-x daily, edition 20261214-2000.
//
// The entry itself lives on X: four public quote posts, listed in
// POSTS.json. This program is only the courier the grader runs — it
// sanity-checks the manifest, then copies it into the output folder
// byte for byte so what gets read is exactly what sits in the repo.
//
// Local run:
//   mkdir -p out
//   MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const manifestPath = join(botDir, "POSTS.json");

function loadPosts(): string[] {
  const parsed: unknown = JSON.parse(readFileSync(manifestPath, "utf8"));
  if (
    typeof parsed !== "object" ||
    parsed === null ||
    !Array.isArray((parsed as { posts?: unknown }).posts)
  ) {
    throw new Error('POSTS.json must hold an object with a "posts" array');
  }
  return (parsed as { posts: unknown[] }).posts.map((entry) => {
    if (typeof entry !== "string") {
      throw new Error("every entry in POSTS.json must be a string URL");
    }
    return entry;
  });
}

function checkPosts(posts: string[]): void {
  if (posts.length < 1 || posts.length > 4) {
    throw new Error(`POSTS.json must list 1-4 posts, found ${posts.length}`);
  }
  const urlShape = /^https:\/\/(?:x|twitter)\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/;
  const accounts = new Set<string>();
  const seen = new Set<string>();
  for (const post of posts) {
    const match = urlShape.exec(post);
    if (!match) {
      throw new Error(`not an X post URL: ${post}`);
    }
    accounts.add(match[1].toLowerCase());
    if (seen.has(post)) {
      throw new Error(`duplicate post in POSTS.json: ${post}`);
    }
    seen.add(post);
  }
  if (accounts.has("makefunai")) {
    throw new Error("posts must not be by @makefunai itself");
  }
  if (accounts.size !== 1) {
    throw new Error(
      `all posts must come from one X account, found ${[...accounts].join(", ")}`,
    );
  }
}

const posts = loadPosts();
checkPosts(posts);
mkdirSync(outputDir, { recursive: true });
copyFileSync(manifestPath, join(outputDir, "POSTS.json"));
console.log(`POSTS.json ok: ${posts.length} post(s) copied to ${outputDir}`);
