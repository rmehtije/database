import bcrypt from "bcrypt";

export default async function (fastify) {
  fastify.post("/login", async (request, reply) => {
    const { email, password } = request.body;

    if (!email || !password) {
      return reply.code(400).send({ message: "Missing credentials" });
    }

    const user = await fastify.prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return reply.code(401).send({ message: "Invalid email or password" });
    }

    const valid = await bcrypt.compare(password, user.password);

    if (!valid) {
      return reply.code(401).send({ message: "Invalid email or password" });
    }

    const token = fastify.jwt.sign({ userId: user.id }, { expiresIn: "1h" });

    return {
      token,
      user: {
        email: user.email,
      },
    };
  });
}
