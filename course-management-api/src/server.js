const app = require("./app");
const config = require("./config/config");

app.listen(config.port, () => {
  console.log(`${config.appName} (${config.nodeEnv}) http://localhost:${config.port} unvaninda isleyir`);
});