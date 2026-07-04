import "reflect-metadata";

import { createApp } from "./bootstrap.js";
import { parseAppConfig } from "./config/app-config.js";

const config = parseAppConfig(process.env);
const app = await createApp(process.env);

await app.listen(config.port);
