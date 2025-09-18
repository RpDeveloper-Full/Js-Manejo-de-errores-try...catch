document.getElementById("btnError").addEventListener("click", () => {
  const resultado = document.getElementById("resultado");

  try {
    // Intencionalmente lanzamos un error
    let numero = prompt("Escribe un número");
    if (isNaN(numero)) {
      throw new Error("No escribiste un número válido");
    }
    resultado.textContent = `Número válido: ${numero}`;
  } catch (error) {
    // Captura el error y lo muestra en pantalla
    resultado.textContent = `⚠️ Error: ${error.message}`;
  } finally {
    console.log("Bloque finally ejecutado (opcional).");
  }
});