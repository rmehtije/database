import path from "path";
import { writeFile, mkdir } from "fs/promises";

async function routes(fastify, options) {
  fastify.post("/upload", async (request, reply) => {
    try {
      const saved = [];

      // Process multiple files
      const parts = request.files();

      for await (const part of parts) {
        if (part.type === "file") {
          const uploadDir = path.join(process.cwd(), "uploads");
          await mkdir(uploadDir, { recursive: true });

          const fileName = `${Date.now()}_${part.filename}`;
          const filePath = path.join(uploadDir, fileName);

          // Write file to disk
          await writeFile(filePath, await part.toBuffer());

          saved.push({
            path: `/uploads/${fileName}`,
            fileName,
            originalName: part.filename,
            size: part.file.bytesRead,
            fieldname: part.fieldname,
          });
        }
      }

      if (saved.length === 0) {
        return reply.code(400).send({ error: "No files uploaded" });
      }

      return reply.send({ success: true, files: saved });
    } catch (error) {
      console.error("Upload error:", error);
      return reply
        .code(500)
        .send({ error: "Upload failed", details: error.message });
    }
  });
}

export default routes;
