import { BlobsServer } from "@netlify/blobs/server";
import { spawn } from "node:child_process";
import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";

// Netlify Blobs ko local chala kar app start karta hai, taaki live wala storage code test ho.
const server = new BlobsServer({ directory: await mkdtemp(`${tmpdir()}/blobs-`), token: "t", port: 8971 });
await server.start();
const context = Buffer.from(JSON.stringify({ edgeURL: "http://localhost:8971", uncachedEdgeURL: "http://localhost:8971", token: "t", siteID: "test" })).toString("base64");
spawn("npx", ["next", "start", "-p", "3100"], { stdio: "inherit", env: { ...process.env, NETLIFY_BLOBS_CONTEXT: context } });
