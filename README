# 💰 Simulador Web de Economía Familiar

> Herramienta educativa interactiva para comprender cómo el aumento de precios afecta el presupuesto familiar y verificar si el dinero alcanza para realizar compras básicas.

---

## 📋 Descripción

**Simulador Web de Economía Familiar: Precios de Alimentos y Compras Familiares** es un proyecto web educativo desarrollado íntegramente con HTML5, CSS3 y JavaScript puro. Permite a las familias:

- Calcular el impacto del incremento de precios en su gasto semanal y mensual.
- Verificar si su presupuesto cubre los productos básicos del hogar.
- Clasificar su nivel de gasto (Bajo, Medio o Alto).

---

## 🎯 Objetivo

Desarrollar una aplicación web interactiva que:
1. Muestre de forma visual cómo la inflación afecta la economía familiar.
2. Permita simular compras con presupuesto real y productos reales.
3. Eduque sobre conceptos financieros básicos mediante una interfaz clara y accesible.

---

## 🛠️ Tecnologías Utilizadas

| Tecnología | Uso |
|------------|-----|
| **HTML5** | Estructura semántica (header, nav, main, section, article, footer) |
| **CSS3** | Estilos, diseño responsivo, animaciones, Custom Properties |
| **JavaScript ES6+** | Lógica, validación, cálculos, manipulación del DOM |
| **DOM API** | getElementById, querySelector, addEventListener, innerHTML, textContent |

> ⚠️ Sin frameworks, sin librerías externas, sin Bootstrap, sin bases de datos.

---

## 📁 Estructura de Carpetas

```
proyecto-web-crisis/
│
├── index.html          ← Página principal con toda la estructura HTML5
│
├── css/
│   └── estilos.css     ← Hoja de estilos completa con Media Queries
│
├── js/
│   └── script.js       ← Lógica JavaScript con manipulación del DOM
│
└── README.md           ← Documentación del proyecto
```

---

## 🚀 Funciones del Simulador

### 🧮 Escenario B — Simulador de Precios de Alimentos

Permite ingresar:
- Nombre del producto
- Precio anterior y precio actual (en Bs)
- Cantidad consumida por semana
- Número de semanas

**Calcula automáticamente:**
- Incremento del precio por unidad
- Porcentaje de aumento
- Gasto semanal anterior y actual
- Gasto mensual estimado (antes y ahora)
- Diferencia total entre antes y ahora

**Indicadores de color:**
- 🟢 Verde → aumento menor al 15%
- 🟡 Amarillo → aumento entre 15% y 35%
- 🔴 Rojo → aumento mayor al 35%

---

### 🛒 Escenario D — Simulador de Compras Familiares

Permite ingresar:
- Presupuesto familiar disponible (Bs)
- 3 productos: nombre, precio unitario, cantidad

**Calcula automáticamente:**
- Subtotal de cada producto
- Total de la compra
- Saldo restante o monto faltante
- Porcentaje del presupuesto utilizado
- Clasificación del gasto:
  - ✅ **Gasto Bajo** → menos del 50% utilizado
  - ⚠️ **Gasto Medio** → entre 50% y 80%
  - 🔴 **Gasto Alto** → más del 80%

---

### 📚 Casos de Estudio incluidos

| Caso | Simulador | Descripción |
|------|-----------|-------------|
| Caso 1 | Precios | Arroz: de 8 Bs a 11 Bs, 10 unid/semana × 4 semanas |
| Caso 2 | Precios | Aceite: de 12 Bs a 18 Bs, 4 unid/semana × 4 semanas |
| Caso 3 | Compras | Presupuesto 500 Bs — Alcanza (400 Bs de compra) |
| Caso 4 | Compras | Presupuesto 500 Bs — No alcanza (580 Bs de compra) |

Cada caso incluye un botón **"Cargar en Simulador"** que rellena automáticamente los campos.

---

## ▶️ Cómo Ejecutar el Proyecto

### Opción 1 — Abrir directamente
1. Descarga o clona el repositorio.
2. Abre el archivo `index.html` con tu navegador web preferido (Chrome, Firefox, Edge).
3. ¡Listo! No requiere servidor ni instalación.

### Opción 2 — Visual Studio Code con Live Server
1. Abre la carpeta del proyecto en VS Code.
2. Instala la extensión **Live Server** (si no la tienes).
3. Haz clic derecho en `index.html` → **"Open with Live Server"**.
4. El proyecto se abrirá automáticamente en `http://127.0.0.1:5500`.

### Opción 3 — Publicar en GitHub Pages
1. Sube todos los archivos a un repositorio público en GitHub.
2. Ve a **Settings → Pages**.
3. En **Source**, selecciona la rama `main` y la carpeta `/ (root)`.
4. GitHub generará la URL pública en unos segundos.

---

## 🎨 Paleta de Colores

| Variable | Color | Uso |
|----------|-------|-----|
| `--color-principal` | `#1E3A5F` | Navbar, encabezados, bordes |
| `--color-secundario` | `#2563EB` | Botones primarios, acciones |
| `--color-exito` | `#16A34A` | Resultados normales (verde) |
| `--color-advertencia` | `#D97706` | Resultados de advertencia (amarillo) |
| `--color-alerta` | `#DC2626` | Resultados críticos (rojo) |
| `--color-fondo` | `#F8FAFC` | Fondo general de la página |
| `--color-tarjeta` | `#FFFFFF` | Fondo de tarjetas y formularios |

---

## 📱 Diseño Responsivo

El proyecto se adapta correctamente a tres dispositivos mediante Media Queries:

- 💻 **Computadora** (> 900px): diseño de 2 columnas, todas las secciones en su máximo.
- 📱 **Tablet** (≤ 900px): diseño de 1 o 2 columnas según la sección.
- 📲 **Celular** (≤ 600px): una sola columna, menú hamburguesa en la navegación.

---

## 🧠 Conceptos DOM Demostrados

```javascript
// 1. document.getElementById() — Selecciona un elemento por su ID
var producto = document.getElementById('producto');

// 2. querySelector() — Selecciona con selector CSS
var navLinks = document.querySelector('#navLinks');

// 3. addEventListener() — Registra un evento
boton.addEventListener('click', calcularPrecios);

// 4. innerHTML — Escribe HTML dinámico en el DOM
contenedor.innerHTML = '<div class="result-card">...</div>';

// 5. textContent — Escribe texto plano en el DOM
span.textContent = 'Campo obligatorio.';
```

---

## 👤 Autor

**Estudiante:** _[Tu nombre aquí]_  
**Materia:** Programación Web I  
**Proyecto:** Desafío Final — Simulador Web de Economía Familiar  
**Año:** 2025  

---

## 📄 Licencia

Proyecto educativo desarrollado para la materia Programación Web I.  
Libre uso con fines académicos.