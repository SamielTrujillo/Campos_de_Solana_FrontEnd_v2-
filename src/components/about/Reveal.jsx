import { motion } from "framer-motion";

// Componente reutilizable para revelar contenido mediante animaciones.
// Se utiliza en textos, imágenes y secciones que deben aparecer al hacer scroll.
export default function Reveal({
  children,
  delay = 0,
  y = 40,
  duration = 0.9,
  blur = true,
  className = "",
}) {
  return (
    <motion.div
      className={className}

      // Estado inicial antes de entrar en pantalla.
      initial={{
        opacity: 0,
        y,
        filter: blur ? "blur(10px)" : "blur(0px)",
      }}

      // Estado final cuando el elemento es visible.
      whileInView={{
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
      }}

      // Ejecuta la animación una sola vez.
      viewport={{ once: true, amount: 0.2 }}

      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}