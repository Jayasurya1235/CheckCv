import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const outputDir = path.join(__dirname, ".amplify-hosting");
const computeDir = path.join(outputDir, "compute", "default");

console.log("Creating Amplify deployment bundle...");

// Remove previous build
if (fs.existsSync(outputDir)) {
  fs.rmSync(outputDir, { recursive: true, force: true });
}

// Create directories
fs.mkdirSync(computeDir, { recursive: true });

// Files to copy
const files = ["index.js", "server.js", "package.json", "package-lock.json"];

// Copy files
for (const file of files) {
  fs.copyFileSync(path.join(__dirname, file), path.join(computeDir, file));
}

// Directories to copy
const directories = [
  "controllers",
  "routes",
  "services",
  "utils",
  "node_modules",
];

for (const directory of directories) {
  fs.cpSync(path.join(__dirname, directory), path.join(computeDir, directory), {
    recursive: true,
  });
}

// Copy deployment manifest
fs.copyFileSync(
  path.join(__dirname, "deploy-manifest.json"),
  path.join(outputDir, "deploy-manifest.json"),
);

console.log("Amplify deployment bundle created successfully!");
console.log(`Output: ${outputDir}`);
