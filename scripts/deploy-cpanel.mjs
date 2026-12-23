import { spawnSync } from "node:child_process";
import { closeSync, existsSync, mkdirSync, openSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const marker = ".gol-alternate";
const lock = ".gol-build.lock";
const restart = "tmp/restart.txt";

// Exclusive creation prevents concurrent deployments from building the same slot.
closeSync(openSync(lock, "wx"));
try {
  const alternate = !existsSync(marker);
  const target = alternate ? ".next-alt" : ".next";
  console.log("Building inactive slot", target);
  const build = spawnSync(process.execPath, [
    "--v8-pool-size=1", require.resolve("next/dist/bin/next"), "build",
  ], {
    stdio: "inherit",
    env: {
      ...process.env,
      GOL_BUILD_SLOT: alternate ? "alternate" : "default",
      RAYON_NUM_THREADS: "1",
      UV_THREADPOOL_SIZE: "1",
      TOKIO_WORKER_THREADS: "1",
      NEXT_TELEMETRY_DISABLED: "1",
    },
  });
  if (build.error) throw build.error;
  if (build.status !== 0) throw new Error("Build failed. Active slot unchanged.");
  const id = readFileSync(target + "/BUILD_ID", "utf8").trim();
  if (!id) throw new Error("Missing build ID");
  for (const file of ["routes-manifest.json", "required-server-files.json"]) {
    JSON.parse(readFileSync(target + "/" + file, "utf8"));
  }
  mkdirSync("tmp", { recursive: true });
  if (alternate) writeFileSync(marker, id, { flag: "wx" });
  else unlinkSync(marker);
  try {
    writeFileSync(restart, id);
  } catch (error) {
    if (alternate) unlinkSync(marker);
    else writeFileSync(marker, "rollback");
    throw error;
  }
  console.log("Build OK. Restart requested:", target, id);
} finally {
  unlinkSync(lock);
}
