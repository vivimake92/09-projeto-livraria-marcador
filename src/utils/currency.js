export default function formatCurrency(value) {
  if (value == null) {
    const errorMessage = "Preço indisponível";
    return errorMessage;
  }

  const brlValue = `R$ ${value.toFixed(2).replace(".", ",")}`;

  return brlValue;
}
