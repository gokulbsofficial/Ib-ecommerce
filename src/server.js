import http from "http";
import app from "./app.js";
import { config } from "./config/index.js";

const { NODE_ENV, SERVER_PORT } = config.SERVER;

const server = http.createServer(app);

app.set("port", SERVER_PORT);

server.listen(SERVER_PORT);

const onListen = () => {
  console.log(`Server start at port ${SERVER_PORT} on ${NODE_ENV} environment`);
};

const onError = (error) => {
  console.log("Error on starting a server", error);
  process.exit(1);
};

server.on("listening", onListen);
server.on("error", onError);
