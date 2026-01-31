import "dotenv/config";
import fastify from "fastify";
import { PORT } from "./src/config/config.js";
import { ConnectDB } from "./src/config/connect.js";

const start = async () => {
  await ConnectDB(process.env.MONGO_URL);

  const app = fastify();

  app.listen({ port: PORT, host: "0.0.0.0" }, (err, addr) => {
    if (err) {
      console.log(err);
    } else {
      console.log("Grocery App Running on Localhost");
    }
  });
};

start();
