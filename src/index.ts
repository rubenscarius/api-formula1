import Fastify from "fastify";
import { teams } from "./data/data-teams.js";
import { drivers } from "./data/data-drivers.js";
import cors from "@fastify/cors";

// Create a Fastify instance
const server = Fastify({
  logger: true,
});

await server.register(cors, {
  origin: "*",
  methods: ["GET"],
});

// Declare a route
server.get("/teams", async function handler(request, response) {
  response.type("application/json").code(200);
  return teams;
});

server.get("/drivers", async function handler(request, response) {
  response.type("application/json").code(200);
  return drivers;
});

server.get("/drivers/:id", async function handler(request, response) {
  const { id } = request.params as { id: string };
  const driver = drivers.find((d) => d.id === parseInt(id));

  if (driver) {
    return driver;
  } else {
    response.status(404);
    return { message: "Driver not found" };
  }
});

// Run the server!
try {
  await server.listen({ port: 3000 }, () => {
    console.log("Server is running on http://localhost:3000");
  });
} catch (err) {
  server.log.error(err);
  process.exit(1);
}
