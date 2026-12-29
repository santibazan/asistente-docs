import { buscar } from "./buscar";
const tortas = [{ id: 1, nombre: "Rogel" }];
const contacto = { email: "santiago.bazan@email.com", telefono: "2615476419" };

export default {
  async fetch(request: Request, env: Env) {
    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/tortas") {
      return Response.json(tortas);
    }
    if (request.method === "GET" && url.pathname === "/contacto") {
      return Response.json(contacto);
    }
    // NUEVO: preguntarle a la IA
    if (request.method === "GET" && url.pathname === "/preguntar") {
      const pregunta = url.searchParams.get("q");
      if (!pregunta) {
        return Response.json({ error: "Falta la pregunta" }, { status: 400 });
      }

      const encontrados = await buscar(env.AI, pregunta);
      const contexto = encontrados
        .map((d) => `[${d.id}] ${d.titulo}: ${d.texto}`)
        .join("\n");

      const resultado = await env.AI.run("@cf/google/gemma-4-26b-a4b-it", {
        messages: [
          {
            role: "system",
            content: `Respondé en español, en pocas palabras, usando SOLO estos documentos. Al final poné el número del documento que usaste, por ejemplo [1]. Si la respuesta no está, decí "No tengo esa información".\n\n${contexto}`,
          },
          { role: "user", content: pregunta },
        ],
        chat_template_kwargs: { enable_thinking: false },
      });

      return Response.json({
        respuesta: resultado.choices[0].message.content,
        fuentes: encontrados.map((d) => ({
          titulo: d.titulo,
          puntaje: d.puntaje,
        })),
      });
    }
    return Response.json({ error: "No encontrado" }, { status: 404 });
  },
};
