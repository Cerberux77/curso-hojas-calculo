export interface Estudiante {
  nombre: string;
  password: string;
  nombreCompleto: string;
}

export const ESTUDIANTES: Estudiante[] = [
  { nombre: "carlos", password: "04129267390", nombreCompleto: "Carlos" },
  { nombre: "maria", password: "04241218032", nombreCompleto: "Maria" },
  { nombre: "ronaldo", password: "04149027964", nombreCompleto: "Ronaldo" },
  { nombre: "keyverlin", password: "04167188796", nombreCompleto: "Keyverlin" },
];

export const ADMIN_PASSWORD = "profesor2026";

export function verificarEstudiante(nombre: string, password: string): Estudiante | null {
  const normalizado = nombre.toLowerCase().trim();
  return (
    ESTUDIANTES.find(
      (e) => e.nombre === normalizado && e.password === password
    ) ?? null
  );
}
