import {promises as fs} from "node:fs";
import {availableParallelism} from "node:os";
import {join} from "node:path";
import {type ParseArgsOptionsConfig, parseArgs} from "node:util";
import {type Config, type PkgJson, getBinaryFileNames, getTargetParts, loadConfig} from "./config.js";
import {TARGETS, parsePositiveIntOption, runWithConcurrency} from "./lib.js";
import {logDetail, logInfo, logSuccess} from "./log.js";

const defaultConcurrency = String(Math.max(1, Math.min(availableParallelism(), 4)));

export type CreateNpmDirsOpts = {
  "npm-dir": string;
  concurrency: number;
};

export async function createNpmDirs(config: Config, opts: CreateNpmDirsOpts): Promise<void> {
  await runWithConcurrency(config.targets, opts.concurrency, async (target) => {
    await fs.mkdir(join(opts["npm-dir"], target), {recursive: true});
  });
}

export async function copyArtifacts(config: Config, opts: PrepublishOpts): Promise<void> {
  logInfo("Copying artifacts to npm packages...");
  await runWithConcurrency(config.targets, opts.concurrency, async (target) => {
    if (opts["license-file"] !== undefined) {
      await fs.copyFile(opts["license-file"], join(opts["npm-dir"], target, "LICENSE"));
    }
    for (const fileName of getBinaryFileNames(config)) {
      const destPath = join(opts["npm-dir"], target, fileName);

      await fs.copyFile(join(opts["artifacts-dir"], target, fileName), destPath);
      logDetail(`${target} → ${destPath}`);
    }
  });
}

export async function updateTargetPkgJsons(pkgJson: PkgJson, config: Config, opts: PrepublishOpts): Promise<void> {
  logInfo("Generating target package.json files...");
  await runWithConcurrency(config.targets, opts.concurrency, async (target) => {
    const {platform, arch, abi} = getTargetParts(target);

    const libc = platform !== "linux" ? undefined : abi === "gnu" ? "glibc" : abi === "musl" ? "musl" : undefined;

    const targetDir = join(opts["npm-dir"], target);
    const targetPkgJson = {
      cpu: [arch],
      files: getBinaryFileNames(config),
      license: pkgJson.license,
      // A package with variants has no single entry point, `requireNapiLibrary` loads the variant file by path
      ...(config.variants ? {} : {main: `${config.binaryName}.node`}),
      name: `${pkgJson.name}-${target}`,
      os: [platform],
      publishConfig: pkgJson.publishConfig,
      repository: pkgJson.repository,
      version: pkgJson.version,
      ...(libc ? {libc: [libc]} : {}),
    };
    await fs.writeFile(join(targetDir, "package.json"), JSON.stringify(targetPkgJson, null, 2));
    await fs.writeFile(
      join(targetDir, "README.md"),
      `# \`${targetPkgJson.name}\`\n
This is the ${target} target package for ${pkgJson.name}.

`
    );
    logDetail(`Created ${join(targetDir, "package.json")}`);
  });
}

export function updateOptionalDependencies(pkgJson: PkgJson, config: Config): PkgJson {
  const optionalDependencies = {...pkgJson.optionalDependencies};
  for (const target of TARGETS) {
    delete optionalDependencies[`${pkgJson.name}-${target}`];
  }
  for (const target of config.targets) {
    optionalDependencies[`${pkgJson.name}-${target}`] = pkgJson.version;
  }
  pkgJson.optionalDependencies = optionalDependencies;
  return pkgJson;
}

type PrepublishOpts = {
  "artifacts-dir": string;
  "license-file"?: string;
  "npm-dir": string;
  concurrency: number;
};

const prepublishOptions = {
  "artifacts-dir": {
    default: "artifacts",
    type: "string",
  },
  concurrency: {
    default: defaultConcurrency,
    type: "string",
  },
  "license-file": {
    type: "string",
  },
  "main-only": {
    default: false,
    type: "boolean",
  },
  "npm-dir": {
    default: "npm",
    type: "string",
  },
  "platforms-only": {
    default: false,
    type: "boolean",
  },
} satisfies ParseArgsOptionsConfig;

export async function prepublishCli(): Promise<void> {
  const {values} = parseArgs({
    allowPositionals: true,
    options: prepublishOptions,
  });

  if (values["platforms-only"] && values["main-only"]) {
    throw new Error("--platforms-only and --main-only are mutually exclusive");
  }

  const {pkgJson, config} = await loadConfig();
  const concurrency = parsePositiveIntOption(
    "concurrency",
    values.concurrency as string | undefined,
    Number(defaultConcurrency)
  );

  logInfo(`Preparing ${pkgJson.name}@${pkgJson.version} for publishing with concurrency ${concurrency}...`);

  const opts: PrepublishOpts = {
    "artifacts-dir": values["artifacts-dir"],
    concurrency,
    "license-file": values["license-file"],
    "npm-dir": values["npm-dir"],
  };

  if (!values["main-only"]) {
    await createNpmDirs(config, opts);
    await copyArtifacts(config, opts);
    await updateTargetPkgJsons(pkgJson, config, opts);
    logSuccess(`Prepared ${config.targets.length} target package(s) in ${values["npm-dir"]}/`);
  }

  if (!values["platforms-only"]) {
    logInfo("Updating package.json with optionalDependencies...");
    const updatedPkgJson = updateOptionalDependencies(pkgJson, config);
    await fs.writeFile("package.json", JSON.stringify(updatedPkgJson, null, 2));
    logSuccess("Prepared main package");
  }
}
