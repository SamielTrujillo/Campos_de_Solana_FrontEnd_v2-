// Formatea precios para mostrarlos en la interfaz.
export function formatPrice(value) {
  const price = Number(value) || 0;

  const hasDecimals = price % 1 !== 0;

  return price.toLocaleString("es-BO", {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: hasDecimals ? 2 : 2,
  });
}