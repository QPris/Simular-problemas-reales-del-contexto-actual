/**
 * ============================================================
 * SIMULADOR DE ECONOMÍA FAMILIAR
 * Archivo: script.js
 * Descripción: Lógica principal con manipulación del DOM,
 *              validación de formularios y cálculos financieros.
 * Tecnología: JavaScript ES6+ puro (sin librerías externas)
 * ============================================================
 *
 * Métodos del DOM demostrados:
 *  - document.getElementById()
 *  - document.querySelector()
 *  - addEventListener()
 *  - element.innerHTML
 *  - element.textContent
 *  - element.style
 *  - element.classList
 */

/* ============================================================
   UTILIDADES GENERALES
   ============================================================ */

/**
 * Formatea un número como moneda boliviana.
 * @param {number} num - Valor a formatear.
 * @returns {string} "0.00 Bs"
 */
function formatearBs(num) {
  return num.toFixed(2) + ' Bs';
}

/**
 * Muestra un mensaje de error debajo de un campo.
 * Usa document.getElementById() para seleccionar el elemento.
 * @param {string} campoId - ID del input con error.
 * @param {string} spanId  - ID del span donde se muestra el mensaje.
 * @param {string} mensaje - Texto del error.
 */
function mostrarError(campoId, spanId, mensaje) {
  // Usando document.getElementById() — método del DOM
  var campo = document.getElementById(campoId);
  var span  = document.getElementById(spanId);

  campo.classList.add('input-error');   // Cambia estilo del input
  span.textContent = mensaje;           // Muestra error (textContent)
}

/**
 * Limpia el mensaje de error de un campo.
 * @param {string} campoId - ID del input.
 * @param {string} spanId  - ID del span de error.
 */
function limpiarError(campoId, spanId) {
  var campo = document.getElementById(campoId);
  var span  = document.getElementById(spanId);
  campo.classList.remove('input-error');
  span.textContent = '';
}

/**
 * Valida que un campo de texto no esté vacío.
 * @param {string} valor  - Valor del campo.
 * @returns {boolean}
 */
function esTextoValido(valor) {
  return valor.trim() !== '';
}

/**
 * Valida que un campo numérico sea positivo.
 * @param {string|number} valor - Valor del campo.
 * @returns {boolean}
 */
function esNumeroPositivo(valor) {
  return valor !== '' && !isNaN(valor) && parseFloat(valor) > 0;
}

/* ============================================================
   NAVEGACIÓN RESPONSIVA (HAMBURGUESA)
   ============================================================ */
// Usando querySelector() — método del DOM
var navToggle = document.querySelector('#navToggle');
var navLinks  = document.querySelector('#navLinks');

// Usando addEventListener() — método del DOM
navToggle.addEventListener('click', function () {
  navLinks.classList.toggle('open');
});

// Cerrar menú al hacer click en cualquier enlace
document.querySelectorAll('.nav-links a').forEach(function (enlace) {
  enlace.addEventListener('click', function () {
    navLinks.classList.remove('open');
  });
});

/* ============================================================
   SIMULADOR B: PRECIOS DE ALIMENTOS
   ============================================================ */

/**
 * Valida todos los campos del formulario de precios.
 * @returns {boolean} true si todo es válido.
 */
function validarFormularioPrecios() {
  var valido = true;

  // Limpiar errores previos
  ['producto','precioAnterior','precioActual','cantidadSemanal','numSemanas'].forEach(function(id) {
    limpiarError(id, 'err-' + id);
  });

  // Validar nombre del producto
  var producto = document.getElementById('producto').value;
  if (!esTextoValido(producto)) {
    mostrarError('producto', 'err-producto', 'Ingresa el nombre del producto.');
    valido = false;
  }

  // Validar precio anterior
  var precioAnt = document.getElementById('precioAnterior').value;
  if (!esNumeroPositivo(precioAnt)) {
    mostrarError('precioAnterior', 'err-precioAnterior', 'Ingresa un precio anterior válido (> 0).');
    valido = false;
  }

  // Validar precio actual
  var precioAct = document.getElementById('precioActual').value;
  if (!esNumeroPositivo(precioAct)) {
    mostrarError('precioActual', 'err-precioActual', 'Ingresa un precio actual válido (> 0).');
    valido = false;
  }

  // Validar cantidad semanal
  var cantidad = document.getElementById('cantidadSemanal').value;
  if (!esNumeroPositivo(cantidad)) {
    mostrarError('cantidadSemanal', 'err-cantidadSemanal', 'Ingresa una cantidad válida (> 0).');
    valido = false;
  }

  // Validar número de semanas
  var semanas = document.getElementById('numSemanas').value;
  if (!esNumeroPositivo(semanas)) {
    mostrarError('numSemanas', 'err-numSemanas', 'Ingresa un número de semanas válido (> 0).');
    valido = false;
  }

  return valido;
}

/**
 * Realiza los cálculos del simulador de precios y muestra resultados.
 * Cálculos:
 *  - Incremento de precio
 *  - Porcentaje de aumento
 *  - Gasto semanal (antes y ahora)
 *  - Gasto mensual estimado (antes y ahora)
 *  - Diferencia entre antes y ahora
 */
function calcularPrecios() {
  // 1) Validar antes de calcular
  if (!validarFormularioPrecios()) return;

  // 2) Capturar datos con document.getElementById()
  var producto      = document.getElementById('producto').value.trim();
  var precioAnt     = parseFloat(document.getElementById('precioAnterior').value);
  var precioAct     = parseFloat(document.getElementById('precioActual').value);
  var cantidad      = parseFloat(document.getElementById('cantidadSemanal').value);
  var numSemanas    = parseFloat(document.getElementById('numSemanas').value);

  // 3) Realizar cálculos
  var incremento        = precioAct - precioAnt;                  // Diferencia de precio por unidad
  var porcentajeAumento = (incremento / precioAnt) * 100;         // % de aumento
  var gastoSemAnt       = precioAnt * cantidad;                   // Gasto semanal anterior
  var gastoSemAct       = precioAct * cantidad;                   // Gasto semanal actual
  var gastoMensAnt      = gastoSemAnt * numSemanas;               // Gasto mensual anterior
  var gastoMensAct      = gastoSemAct * numSemanas;               // Gasto mensual actual
  var diferenciaTotal   = gastoMensAct - gastoMensAnt;            // Diferencia mensual

  // 4) Determinar nivel de alerta según el porcentaje de aumento
  var nivelAlerta;
  if (porcentajeAumento < 15) {
    nivelAlerta = 'normal';     // Verde
  } else if (porcentajeAumento < 35) {
    nivelAlerta = 'warning';    // Amarillo
  } else {
    nivelAlerta = 'critical';   // Rojo
  }

  // 5) Construir HTML de las tarjetas de resultados con innerHTML
  var htmlTarjetas = '';

  htmlTarjetas += crearTarjeta('Producto analizado', producto, '', 'info');
  htmlTarjetas += crearTarjeta('Incremento por unidad', formatearBs(incremento), 'Precio subió ' + formatearBs(incremento), nivelAlerta);
  htmlTarjetas += crearTarjeta('Porcentaje de aumento', porcentajeAumento.toFixed(1) + '%', 'Respecto al precio anterior', nivelAlerta);
  htmlTarjetas += crearTarjeta('Gasto semanal anterior', formatearBs(gastoSemAnt), cantidad + ' unidades × ' + formatearBs(precioAnt), 'normal');
  htmlTarjetas += crearTarjeta('Gasto semanal actual', formatearBs(gastoSemAct), cantidad + ' unidades × ' + formatearBs(precioAct), nivelAlerta);
  htmlTarjetas += crearTarjeta('Gasto mensual anterior', formatearBs(gastoMensAnt), 'En ' + numSemanas + ' semanas', 'normal');
  htmlTarjetas += crearTarjeta('Gasto mensual actual', formatearBs(gastoMensAct), 'En ' + numSemanas + ' semanas', nivelAlerta);
  htmlTarjetas += crearTarjeta('Diferencia mensual', formatearBs(diferenciaTotal), 'Pagas ' + formatearBs(diferenciaTotal) + ' más al mes', nivelAlerta);

  // 6) Insertar tarjetas en el DOM usando innerHTML
  var contenedor = document.getElementById('tarjetasPrecios');
  contenedor.innerHTML = htmlTarjetas;

  // 7) Mostrar área de resultados (display: block)
  var areaResultados = document.getElementById('resultadosPrecios');
  areaResultados.style.display = 'block';

  // 8) Scroll suave hacia los resultados
  areaResultados.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/**
 * Limpia el formulario de precios y los resultados.
 * El botón Limpiar: vacía inputs, elimina resultados y restaura estilos.
 */
function limpiarPrecios() {
  // Vaciar todos los inputs del formulario
  var idsPrecios = ['producto','precioAnterior','precioActual','cantidadSemanal','numSemanas'];
  idsPrecios.forEach(function(id) {
    document.getElementById(id).value = '';
    limpiarError(id, 'err-' + id);
  });

  // Eliminar resultados del DOM
  document.getElementById('tarjetasPrecios').innerHTML = '';

  // Ocultar el área de resultados (restaurar estilos)
  document.getElementById('resultadosPrecios').style.display = 'none';
}

/* ============================================================
   SIMULADOR D: COMPRAS FAMILIARES
   ============================================================ */

/**
 * Valida todos los campos del formulario de compras.
 * @returns {boolean} true si todo es válido.
 */
function validarFormularioCompras() {
  var valido = true;

  // Campos a validar: [inputId, spanId, tipo, label]
  var campos = [
    { id: 'presupuesto',  span: 'err-presupuesto',  tipo: 'num',  label: 'el presupuesto' },
    { id: 'prod1nombre',  span: 'err-prod1nombre',  tipo: 'txt',  label: 'el nombre del Producto 1' },
    { id: 'prod1precio',  span: 'err-prod1precio',  tipo: 'num',  label: 'el precio del Producto 1' },
    { id: 'prod1cantidad',span: 'err-prod1cantidad',tipo: 'num',  label: 'la cantidad del Producto 1' },
    { id: 'prod2nombre',  span: 'err-prod2nombre',  tipo: 'txt',  label: 'el nombre del Producto 2' },
    { id: 'prod2precio',  span: 'err-prod2precio',  tipo: 'num',  label: 'el precio del Producto 2' },
    { id: 'prod2cantidad',span: 'err-prod2cantidad',tipo: 'num',  label: 'la cantidad del Producto 2' },
    { id: 'prod3nombre',  span: 'err-prod3nombre',  tipo: 'txt',  label: 'el nombre del Producto 3' },
    { id: 'prod3precio',  span: 'err-prod3precio',  tipo: 'num',  label: 'el precio del Producto 3' },
    { id: 'prod3cantidad',span: 'err-prod3cantidad',tipo: 'num',  label: 'la cantidad del Producto 3' },
  ];

  // Limpiar errores previos
  campos.forEach(function(c) { limpiarError(c.id, c.span); });

  // Validar cada campo
  campos.forEach(function(c) {
    var valor = document.getElementById(c.id).value;
    var esValido = c.tipo === 'txt' ? esTextoValido(valor) : esNumeroPositivo(valor);
    if (!esValido) {
      mostrarError(c.id, c.span, 'Ingresa ' + c.label + ' (valor válido).');
      valido = false;
    }
  });

  return valido;
}

/**
 * Realiza los cálculos del simulador de compras y muestra resultados.
 * Cálculos:
 *  - Total de cada producto (precio × cantidad)
 *  - Total de compra
 *  - Saldo restante
 *  - Monto faltante (si aplica)
 *  - Clasificación del gasto (Bajo / Medio / Alto)
 */
function calcularCompras() {
  // 1) Validar formulario
  if (!validarFormularioCompras()) return;

  // 2) Capturar datos del presupuesto
  var presupuesto = parseFloat(document.getElementById('presupuesto').value);

  // 3) Capturar los 3 productos
  var productos = [
    {
      nombre:   document.getElementById('prod1nombre').value.trim(),
      precio:   parseFloat(document.getElementById('prod1precio').value),
      cantidad: parseFloat(document.getElementById('prod1cantidad').value)
    },
    {
      nombre:   document.getElementById('prod2nombre').value.trim(),
      precio:   parseFloat(document.getElementById('prod2precio').value),
      cantidad: parseFloat(document.getElementById('prod2cantidad').value)
    },
    {
      nombre:   document.getElementById('prod3nombre').value.trim(),
      precio:   parseFloat(document.getElementById('prod3precio').value),
      cantidad: parseFloat(document.getElementById('prod3cantidad').value)
    }
  ];

  // 4) Calcular total de cada producto y total de la compra
  var totalCompra = 0;
  productos.forEach(function(p) {
    p.subtotal = p.precio * p.cantidad;
    totalCompra += p.subtotal;
  });

  // 5) Calcular saldo, faltante y porcentaje utilizado
  var saldoRestante   = presupuesto - totalCompra;
  var montoFaltante   = totalCompra > presupuesto ? totalCompra - presupuesto : 0;
  var porcentajeUso   = (totalCompra / presupuesto) * 100;
  var presupuestoAlcanza = totalCompra <= presupuesto;

  // 6) Clasificar el gasto
  var clasificacion, nivelClasif, badgeClass;
  if (porcentajeUso < 50) {
    clasificacion = '✅ Gasto Bajo';
    nivelClasif   = 'normal';
    badgeClass    = 'badge--bajo';
  } else if (porcentajeUso <= 80) {
    clasificacion = '⚠️ Gasto Medio';
    nivelClasif   = 'warning';
    badgeClass    = 'badge--medio';
  } else {
    clasificacion = '🔴 Gasto Alto';
    nivelClasif   = 'critical';
    badgeClass    = 'badge--alto';
  }

  // 7) Construir HTML de tarjetas de resultados
  var htmlTarjetas = '';

  // Tarjetas de cada producto
  productos.forEach(function(p, i) {
    htmlTarjetas += crearTarjeta(
      'Producto ' + (i + 1) + ': ' + p.nombre,
      formatearBs(p.subtotal),
      p.cantidad + ' × ' + formatearBs(p.precio),
      'info'
    );
  });

  // Total de compra
  var nivelTotal = presupuestoAlcanza ? 'normal' : 'critical';
  htmlTarjetas += crearTarjeta('Total de Compra', formatearBs(totalCompra), 'Suma de todos los productos', nivelTotal);

  // Saldo restante o monto faltante
  if (presupuestoAlcanza) {
    htmlTarjetas += crearTarjeta(
      'Saldo Restante',
      formatearBs(saldoRestante),
      '¡El presupuesto alcanza! 🎉',
      'normal'
    );
  } else {
    htmlTarjetas += crearTarjeta(
      'Monto Faltante',
      formatearBs(montoFaltante),
      '⚠ El presupuesto NO alcanza',
      'critical'
    );
  }

  // Porcentaje utilizado
  htmlTarjetas += crearTarjeta(
    'Presupuesto Utilizado',
    porcentajeUso.toFixed(1) + '%',
    'De ' + formatearBs(presupuesto) + ' disponibles',
    nivelClasif
  );

  // Clasificación del gasto (tarjeta completa)
  htmlTarjetas += '<div class="result-card result-card--' + nivelClasif + ' result-card--full">' +
    '<div class="result-label">Clasificación del Gasto</div>' +
    '<span class="clasificacion-badge ' + badgeClass + '">' + clasificacion + '</span>' +
    '<div class="result-sub">Basado en el ' + porcentajeUso.toFixed(1) + '% de uso del presupuesto</div>' +
    '</div>';

  // 8) Insertar en el DOM usando innerHTML
  document.getElementById('tarjetasCompras').innerHTML = htmlTarjetas;

  // 9) Mostrar área de resultados
  var areaResultados = document.getElementById('resultadosCompras');
  areaResultados.style.display = 'block';

  // 10) Scroll a resultados
  areaResultados.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/**
 * Limpia el formulario de compras y los resultados.
 */
function limpiarCompras() {
  var ids = [
    'presupuesto',
    'prod1nombre','prod1precio','prod1cantidad',
    'prod2nombre','prod2precio','prod2cantidad',
    'prod3nombre','prod3precio','prod3cantidad'
  ];

  // Vaciar inputs y limpiar errores
  ids.forEach(function(id) {
    document.getElementById(id).value = '';
    var spanId = 'err-' + id;
    var span = document.getElementById(spanId);
    if (span) {
      span.textContent = '';
      document.getElementById(id).classList.remove('input-error');
    }
  });

  // Eliminar resultados del DOM
  document.getElementById('tarjetasCompras').innerHTML = '';

  // Ocultar área de resultados (restaurar estilos)
  document.getElementById('resultadosCompras').style.display = 'none';
}

/* ============================================================
   FUNCIÓN AUXILIAR: CREAR TARJETA DE RESULTADO
   ============================================================ */

/**
 * Genera el HTML de una tarjeta de resultado.
 * @param {string} etiqueta - Título de la tarjeta.
 * @param {string} valor    - Valor principal.
 * @param {string} sub      - Descripción secundaria.
 * @param {string} tipo     - 'normal' | 'warning' | 'critical' | 'info'
 * @returns {string} HTML de la tarjeta.
 */
function crearTarjeta(etiqueta, valor, sub, tipo) {
  return '<div class="result-card result-card--' + tipo + '">' +
    '<div class="result-label">' + etiqueta + '</div>' +
    '<div class="result-value">' + valor + '</div>' +
    (sub ? '<div class="result-sub">' + sub + '</div>' : '') +
    '</div>';
}

/* ============================================================
   REGISTRO DE EVENTOS CON addEventListener()
   ============================================================ */

// Botones del Simulador de Precios
document.getElementById('btnCalcularPrecios').addEventListener('click', calcularPrecios);
document.getElementById('btnLimpiarPrecios').addEventListener('click', limpiarPrecios);

// Botones del Simulador de Compras
document.getElementById('btnCalcularCompras').addEventListener('click', calcularCompras);
document.getElementById('btnLimpiarCompras').addEventListener('click', limpiarCompras);

/* ============================================================
   CASOS DE ESTUDIO — FUNCIONES DE CARGA RÁPIDA
   ============================================================ */

/**
 * Carga el Caso 1 en el simulador de precios (Arroz).
 * Rellena los campos y hace scroll al formulario.
 */
function cargarCaso1() {
  document.getElementById('producto').value      = 'Arroz';
  document.getElementById('precioAnterior').value = '8';
  document.getElementById('precioActual').value   = '11';
  document.getElementById('cantidadSemanal').value = '10';
  document.getElementById('numSemanas').value      = '4';
  document.getElementById('simulador-precios').scrollIntoView({ behavior: 'smooth' });
}

/**
 * Carga el Caso 2 en el simulador de precios (Aceite).
 */
function cargarCaso2() {
  document.getElementById('producto').value      = 'Aceite';
  document.getElementById('precioAnterior').value = '12';
  document.getElementById('precioActual').value   = '18';
  document.getElementById('cantidadSemanal').value = '4';
  document.getElementById('numSemanas').value      = '4';
  document.getElementById('simulador-precios').scrollIntoView({ behavior: 'smooth' });
}

/**
 * Carga el Caso 3 en el simulador de compras (presupuesto alcanza).
 */
function cargarCaso3() {
  document.getElementById('presupuesto').value   = '500';
  document.getElementById('prod1nombre').value   = 'Arroz';
  document.getElementById('prod1precio').value   = '120';
  document.getElementById('prod1cantidad').value = '1';
  document.getElementById('prod2nombre').value   = 'Aceite';
  document.getElementById('prod2precio').value   = '180';
  document.getElementById('prod2cantidad').value = '1';
  document.getElementById('prod3nombre').value   = 'Azúcar';
  document.getElementById('prod3precio').value   = '100';
  document.getElementById('prod3cantidad').value = '1';
  document.getElementById('simulador-compras').scrollIntoView({ behavior: 'smooth' });
}

/**
 * Carga el Caso 4 en el simulador de compras (presupuesto NO alcanza).
 */
function cargarCaso4() {
  document.getElementById('presupuesto').value   = '500';
  document.getElementById('prod1nombre').value   = 'Arroz';
  document.getElementById('prod1precio').value   = '200';
  document.getElementById('prod1cantidad').value = '1';
  document.getElementById('prod2nombre').value   = 'Aceite';
  document.getElementById('prod2precio').value   = '180';
  document.getElementById('prod2cantidad').value = '1';
  document.getElementById('prod3nombre').value   = 'Azúcar';
  document.getElementById('prod3precio').value   = '200';
  document.getElementById('prod3cantidad').value = '1';
  document.getElementById('simulador-compras').scrollIntoView({ behavior: 'smooth' });
}

/* ============================================================
   RESALTAR ENLACE DE NAVEGACIÓN ACTIVO AL HACER SCROLL
   Usa querySelector() y classList para cambiar estilos dinámicamente
   ============================================================ */
window.addEventListener('scroll', function () {
  var secciones = document.querySelectorAll('section[id]');
  var scrollPos = window.scrollY + 80; // offset del header fijo

  secciones.forEach(function (seccion) {
    var inicio = seccion.offsetTop;
    var fin    = inicio + seccion.offsetHeight;
    var id     = seccion.getAttribute('id');
    // Usando querySelector() con selector de atributo
    var enlace = document.querySelector('.nav-links a[href="#' + id + '"]');

    if (enlace) {
      if (scrollPos >= inicio && scrollPos < fin) {
        enlace.classList.add('active');
      } else {
        enlace.classList.remove('active');
      }
    }
  });
});