export function FormatPrice(number: number) {
  // Verifica si el número es un entero o tiene decimales
  const isInteger = number === Math.floor(number);

  // Si es un entero, devuelve directamente sin formato
  if (isInteger) {
    return number.toLocaleString('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
      minimumFractionDigits: 0,
    });
  } else {
    // Si tiene decimales, formatea manteniendo los decimales
    const formattedNumber = parseFloat(number.toFixed(2)); // Mantener solo dos decimales
    return formattedNumber.toLocaleString('en-US', {
      style: 'currency',
      currency: 'USD',
    });
  }
}
