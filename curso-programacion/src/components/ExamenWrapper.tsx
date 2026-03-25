"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import ExamenView from "@/components/ExamenView";

interface Props {
  nombreEstudiante: string;
  yaRespondio: boolean;
  resultadoPrevio?: {
    puntaje: number;
    total: number;
    aprobado: boolean;
    fecha: string;
  } | null;
}

export default function ExamenWrapper({ nombreEstudiante, yaRespondio, resultadoPrevio }: Props) {
  const router = useRouter();

  useEffect(() => {
    const sesion = sessionStorage.getItem("estudiante");
    if (!sesion) {
      router.replace("/login");
      return;
    }
    const est = JSON.parse(sesion) as { nombre: string };
    if (est.nombre !== nombreEstudiante) {
      router.replace("/login");
    }
  }, [nombreEstudiante, router]);

  return (
    <ExamenView
      nombreEstudiante={nombreEstudiante}
      yaRespondio={yaRespondio}
      resultadoPrevio={resultadoPrevio}
    />
  );
}
