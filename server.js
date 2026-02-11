import Fastify from "fastify";
import fastifyMultipart from "@fastify/multipart";
import cors from "@fastify/cors";
import prismaPlugin from "./plugins/prisma.js";
import uploadRoute from "./routes/uploadRoute.js";
import saveWorkerRoute from "./routes/saveWorkerRoute.js";
import getWorkers from "./routes/getWorkers.js";
import getWorker from "./routes/getWorker.js";

const config = { prefix: "/api" };

const fastify = Fastify({
  logger: true,
});

fastify.register(cors, {
  origin: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
});

await fastify.register(fastifyMultipart, {
  // Optional configuration
  addToBody: true,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
    files: 5, // Maximum number of files
  },
});

fastify.register(prismaPlugin, config);

fastify.register(uploadRoute, config);
fastify.register(saveWorkerRoute, config);
fastify.register(getWorkers, config);
fastify.register(getWorker, config);

// Run the server!
fastify.listen({ port: 3000, host: "0.0.0.0" }, function (err, address) {
  if (err) {
    fastify.log.error(err);
    process.exit(1);
  }
  // Server is now listening on ${address}
});
