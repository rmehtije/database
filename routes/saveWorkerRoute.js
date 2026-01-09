export default async function (fastify) {
  fastify.post("/worker", async (request, reply) => {
    const formData = request.body;

    // Extract important searchable fields
    const fullName = formData?.personalInformation?.fullName ?? null;
    const uuid = formData?.uuid ?? null;

    const worker = await fastify.prisma.worker.create({
      data: {
        uuid,
        fullName,
        data: formData, // store EVERYTHING
      },
    });

    return reply.code(201).send(worker);
  });
}
