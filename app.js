/* eslint-disable @typescript-eslint/no-require-imports -- cPanel loads this entry point as CommonJS. */
const { createServer } = require("node:http");
const next = require("next");

const app = next({ dev: false, dir: __dirname });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = createServer(handle);
  server.on("error", (error) => {
    console.error(error);
    process.exit(1);
  });
  server.listen(Number(process.env.PORT || 3000));
}).catch((error) => {
  console.error(error);
  process.exit(1);
});
