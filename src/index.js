import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../dist/public/css/main.css'


document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("expresion");
  const btnGenerar = document.getElementById("btnGenerar");
  const btnLimpiar = document.getElementById("btnLimpiar");
  const tablaPasos = document.getElementById("tablaPasos");
  const resultado = document.getElementById("resultado");
  const historial = document.getElementById("historial");
  const tipoSelect = document.getElementById("tipo");

  let historialOps = [];

  const limpiar = () => {
    input.value = "";
    tablaPasos.innerHTML = "";
    resultado.textContent = "—";
  };

  btnLimpiar.addEventListener("click", limpiar);

  btnGenerar.addEventListener("click", () => {
    const expresion = input.value.trim();
    const tipo = tipoSelect.value;
    if (!expresion) {
      alert("Por favor, ingresa una expresión.");
      return;
    }

    generar(expresion, tipo);
  });

  function generar(expresion, tipo) {
    tablaPasos.innerHTML = "";
    resultado.textContent = "—";

    let pasos = [];
    let temp = 1;
    let expr = expresion.replace(/\s+/g, "");
    const regex = /\([^()]*\)|[a-zA-Z0-9]+[\*\/][a-zA-Z0-9]+|[a-zA-Z0-9]+[\+\-][a-zA-Z0-9]+/;

    while (regex.test(expr)) {
      const match = expr.match(regex)[0];
      const op = ["*", "/", "+", "-"].find((o) => match.includes(o));
      const [arg1, arg2] = match.split(op);
      const res = `t${temp++}`;
      pasos.push({ op, arg1, arg2, res });
      expr = expr.replace(match, res);
    }

    pasos.push({ op: "=", arg1: expr, arg2: "", res: "r" });

    // Mostrar pasos en tabla
    pasos.forEach((p, i) => {
      const row = document.createElement("tr");
      if (tipo === "triplo" || tipo === "ambos") {
        row.innerHTML = `
          <td>${i + 1}</td>
          <td>${p.op}</td>
          <td>${p.arg1}</td>
          <td>${p.arg2}</td>
          <td>${p.res}</td>
        `;
      }
      tablaPasos.appendChild(row);
    });

    if (tipo === "cuadruplo" || tipo === "ambos") {
      const separador = document.createElement("tr");
      separador.innerHTML = `<td colspan="5" class="table-secondary fw-bold text-center">Cuádruplos</td>`;
      tablaPasos.appendChild(separador);

      pasos.forEach((p, i) => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${i + 1}</td>
          <td>${p.op}</td>
          <td>${p.arg1}</td>
          <td>${p.arg2}</td>
          <td>${p.res}</td>
        `;
        tablaPasos.appendChild(row);
      });
    }

    // Calcular si es numérica
    try {
      const evalExpr = expresion.replace(/[a-zA-Z]/g, "0");
      resultado.textContent = eval(evalExpr);
    } catch {
      resultado.textContent = "Contiene variables";
    }

    // Agregar al historial
    historialOps.unshift(expresion);
    renderHistorial();
  }

  function renderHistorial() {
    historial.innerHTML = "";
    historialOps.forEach((h) => {
      const li = document.createElement("li");
      li.textContent = h;
      li.classList.add("list-group-item");
      historial.appendChild(li);
    });
  }
});