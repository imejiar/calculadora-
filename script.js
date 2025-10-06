/* -------------------------------------------------------
   Archivo: script.js
   Proyecto: Calculadora Web
   Autor: Iván Gabriel Mejía Ramírez
   Fecha: Octubre 2025
   Descripción:
   Permite realizar las cuatro operaciones básicas:
   suma, resta, multiplicación y división.
---------------------------------------------------------*/

function calcular(operacion) {
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);
  const resultadoDiv = document.getElementById("resultado");

  // Validar que los valores sean números
  if (isNaN(num1) || isNaN(num2)) {
    resultadoDiv.textContent = "Por favor, ingresa ambos números.";
    resultadoDiv.style.color = "red";
    return;
  }

  let resultado;

  // Determinar la operación seleccionada
  switch (operacion) {
    case '+':
      resultado = num1 + num2;
      break;
    case '-':
      resultado = num1 - num2;
      break;
    case '*':
      resultado = num1 * num2;
      break;
    case '/':
      if (num2 === 0) {
        resultadoDiv.textContent = "Error: No se puede dividir entre cero.";
        resultadoDiv.style.color = "red";
        return;
      }
      resultado = num1 / num2;
      break;
    default:
      resultadoDiv.textContent = "Operación no válida.";
      resultadoDiv.style.color = "red";
      return;
  }

  // Mostrar resultado
  resultadoDiv.textContent = `Resultado: ${resultado}`;
  resultadoDiv.style.color = "green";
}
