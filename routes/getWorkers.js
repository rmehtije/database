export default async function (fastify) {
  fastify.get("/workers", async (request, reply) => {
    try {
      const workers = await fastify.prisma.worker.findMany({
        orderBy: { createdAt: "desc" },
      });

      return workers; // Fastify can return directly
    } catch (error) {
      request.log.error(error);
      reply
        .status(500)
        .send({ error: "An error occurred while fetching workers." });
    }
  });
}
