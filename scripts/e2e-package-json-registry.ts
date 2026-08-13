import assert from "node:assert/strict";
import { access, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const registryTemplate = "https://cligentic.railly.dev/r/{name}.json";
const expectedFiles = [
  "src/cli/platform/detect.ts",
  "src/cli/foundation/error-map.ts",
  "src/cli/agent/json-mode.ts",
  "src/cli/agent/trust-ladder.ts",
];

async function exists(path: string) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

async function runShadcn(cwd: string, args: string[]) {
  const process = Bun.spawn(["bunx", "--bun", "shadcn@latest", ...args], {
    cwd,
    env: Bun.env,
    stdout: "pipe",
    stderr: "pipe",
  });
  const [stdout, stderr, exitCode] = await Promise.all([
    new Response(process.stdout).text(),
    new Response(process.stderr).text(),
    process.exited,
  ]);

  assert.equal(exitCode, 0, `shadcn ${args.join(" ")} failed\n${stdout}\n${stderr}`);

  return { stdout, stderr };
}

function parseJsonOutput<T>(output: string, opening: "{" | "["): T {
  const start = output.indexOf(opening);
  assert.notEqual(start, -1, `No JSON found in output:\n${output}`);
  return JSON.parse(output.slice(start)) as T;
}

const consumerDir = await mkdtemp(join(tmpdir(), "cligentic-package-registry-"));

try {
  await mkdir(join(consumerDir, "src"));
  await writeFile(
    join(consumerDir, "package.json"),
    `${JSON.stringify(
      {
        name: "cligentic-package-registry-e2e",
        private: true,
        type: "module",
        packageManager: `bun@${Bun.version}`,
      },
      null,
      2,
    )}\n`,
  );
  await writeFile(join(consumerDir, "src/index.ts"), "export {};\n");

  await runShadcn(consumerDir, ["registry", "add", `@cligentic=${registryTemplate}`]);

  const configuredPackage = JSON.parse(
    await readFile(join(consumerDir, "package.json"), "utf8"),
  ) as {
    registries?: Record<string, string>;
  };
  assert.equal(configuredPackage.registries?.["@cligentic"], registryTemplate);
  assert.equal(await exists(join(consumerDir, "components.json")), false);

  const search = await runShadcn(consumerDir, ["search", "@cligentic", "--json"]);
  const searchResult = parseJsonOutput<{
    items: Array<{ name: string; registry: string }>;
  }>(search.stdout, "{");
  assert.ok(
    searchResult.items.some(
      (item) => item.name === "trust-ladder" && item.registry === "@cligentic",
    ),
  );

  const view = await runShadcn(consumerDir, ["view", "@cligentic/trust-ladder"]);
  const viewResult = parseJsonOutput<
    Array<{
      name: string;
      files?: Array<{ target?: string }>;
      registryDependencies?: string[];
    }>
  >(view.stdout, "[");
  assert.equal(viewResult[0]?.name, "trust-ladder");
  assert.equal(viewResult[0]?.files?.[0]?.target, "src/cli/agent/trust-ladder.ts");
  assert.equal(viewResult[0]?.registryDependencies?.length, 2);

  await runShadcn(consumerDir, ["add", "@cligentic/trust-ladder", "--yes"]);

  for (const file of expectedFiles) {
    assert.equal(await exists(join(consumerDir, file)), true, `${file} was not installed`);
  }

  const installedPackage = JSON.parse(
    await readFile(join(consumerDir, "package.json"), "utf8"),
  ) as {
    dependencies?: Record<string, string>;
  };
  assert.ok(installedPackage.dependencies?.picocolors);
  assert.equal(await exists(join(consumerDir, "components.json")), false);
  assert.equal(await exists(join(consumerDir, "bun.lock")), true);
  assert.equal(await exists(join(consumerDir, "package-lock.json")), false);

  console.log(
    JSON.stringify(
      {
        passed: true,
        registry: "@cligentic",
        installedFiles: expectedFiles,
        componentsJsonCreated: false,
        packageManager: "bun",
      },
      null,
      2,
    ),
  );
} finally {
  await rm(consumerDir, { recursive: true, force: true });
}
