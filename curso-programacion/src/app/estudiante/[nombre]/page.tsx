import EstudianteDashboard from "@/components/EstudianteDashboard";

export default async function EstudiantePage({
  params,
}: {
  params: Promise<{ nombre: string }>;
}) {
  const { nombre } = await params;
  return <EstudianteDashboard nombreParam={nombre} />;
}
