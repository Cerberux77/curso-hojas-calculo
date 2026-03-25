import ExamenWrapper from "@/components/ExamenWrapper";

export default async function ExamenPage({
  params,
}: {
  params: Promise<{ nombre: string }>;
}) {
  const { nombre } = await params;

  // Verificar si ya tiene resultado guardado
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";
  let resultadoPrevio = null;
  let yaRespondio = false;

  try {
    const res = await fetch(`${baseUrl}/api/respuestas`, { cache: "no-store" });
    const datos = await res.json();
    if (datos[nombre]) {
      resultadoPrevio = datos[nombre];
      yaRespondio = true;
    }
  } catch {
    // continúa sin resultado
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <div className="max-w-3xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-white">
            Examen Diagnóstico
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            20 preguntas — Atajos de teclado & Google Sheets vs Excel — Aprueba
            con 80%
          </p>
        </div>
      </div>
      <ExamenWrapper
        nombreEstudiante={nombre}
        yaRespondio={yaRespondio}
        resultadoPrevio={resultadoPrevio}
      />
    </div>
  );
}
