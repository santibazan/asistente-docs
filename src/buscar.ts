import {documentos} from "./documentos"
// Qué tan parecidos son dos textos: más alto = más parecidos
function similitud(a: number[], b: number[]) {
  let suma = 0, largoA = 0, largoB = 0
  for (let i = 0; i < a.length; i++) {
    suma += a[i] * b[i]
    largoA += a[i] ** 2
    largoB += b[i] ** 2
  }
  return suma / (Math.sqrt(largoA) * Math.sqrt(largoB))
}

export async function buscar(ai: Ai, pregunta: string) {
  const textos = documentos.map(d => `${d.titulo}: ${d.texto}`)

  const { data } = await ai.run("@cf/baai/bge-m3", {
    text: [pregunta, ...textos]
  }) as { data: number[][] }

  const [vectorPregunta, ...vectores] = data

  return documentos
    .map((d, i) => ({ ...d, puntaje: similitud(vectorPregunta, vectores[i]) }))
    .sort((a, b) => b.puntaje - a.puntaje)   // de mayor a menor
    .slice(0, 3)                             // los 2 primeros
}