import Fastify from "fastify";
import fastifyMultipart from "@fastify/multipart";
import cors from "@fastify/cors";
import prismaPlugin from "./plugins/prisma.js";
import uploadRoute from "./routes/uploadRoute.js";
import saveWorkerRoute from "./routes/saveWorkerRoute.js";
import getWorkers from "./routes/getWorkers.js";
import getWorker from "./routes/getWorker.js";

const fastify = Fastify({
  logger: true,
});

fastify.register(cors);

await fastify.register(fastifyMultipart, {
  // Optional configuration
  addToBody: true,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
    files: 5, // Maximum number of files
  },
});

fastify.register(prismaPlugin);

fastify.register(uploadRoute);
fastify.register(saveWorkerRoute);
fastify.register(getWorkers);
fastify.register(getWorker);

// Run the server!
fastify.listen({ port: 3000 }, function (err, address) {
  if (err) {
    fastify.log.error(err);
    process.exit(1);
  }
  // Server is now listening on ${address}
});
