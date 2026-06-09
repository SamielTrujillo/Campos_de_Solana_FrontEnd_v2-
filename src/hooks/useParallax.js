import { useRef } from "react";
import { useScroll, useTransform } from "framer-motion";

// Hook reutilizable para crear efecto parallax vertical.
// Se utiliza principalmente en imágenes de fondo.
export default function useParallax(distance = 120) {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Convierte el progreso del scroll en un desplazamiento vertical.
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [-distance, distance]
  );

  return { ref, y };
}