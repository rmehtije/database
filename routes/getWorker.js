export default async function (fastify) {
  fastify.get("/worker/:uuid", async (request, reply) => {
    try {
      const { uuid } = request.params;

      const worker = await fastify.prisma.worker.findUnique({
        where: { uuid },
      });

      return worker; // Fastify can return directly
    } catch (error) {
      request.log.error(error);
      reply
        .status(500)
        .send({ error: "An error occurred while fetching workers." });
    }
  });
}
