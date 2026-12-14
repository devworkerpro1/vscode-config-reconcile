const fs = require("fs");
const path = require("path");

const configPath = path.join(__dirname, "config.merged.json");
const requiredKeys = ["appName", "version", "database", "features", "api"];

if (!fs.existsSync(configPath)) {
  console.error("config.merged.json NOT found");
  process.exit(1);
}

const config = JSON.parse(fs.readFileSync(configPath, "utf8"));
let missing = false;

requiredKeys.forEach((key) => {
  if (!(key in config)) {
    console.error(`Missing top-level key: ${key}`);
    missing = true;
  }
});

if (!config.features.notifications) {
  console.error("Missing feature flag: notifications");
  missing = true;
}

if (missing) {
  console.error("Config validation failed.");
  process.exit(1);
} else {
  console.log("Config validation passed");
  console.log("App:", config.appName, "v" + config.version);
  console.log("Notifications enabled:", config.features.notifications);
  console.log("Logging level:", config.logging.level);
}
