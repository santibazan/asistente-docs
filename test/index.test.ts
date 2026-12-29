import { exports } from "cloudflare:workers";
import { expect, it } from "vite-plus/test";

it("da 400 si falta la pregunta", async () => {
  const res = await exports.default.fetch("https://example.com/preguntar");
  expect(res.status).toBe(400);
});

it("da 404 si la ruta no existe", async () => {
  const res = await exports.default.fetch("https://example.com/nada");
  expect(res.status).toBe(404);
});
