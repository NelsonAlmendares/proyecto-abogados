# Prompt de Diseño y Maquetación: Landing Page para Abogado Senior

**Actúa como un Diseñador UI/UX Experto y Desarrollador Frontend Senior.**
Tu objetivo es diseñar y maquetar una landing page moderna, premium y de alta conversión para la **Lic. Verónica Paniagua**, Abogado y Notario de El Salvador operando en EE.UU. El diseño debe transmitir autoridad, confianza, modernidad y sofisticación.

A continuación, se detallan las directrices de estilo, paleta de colores, estructura de secciones, el contenido real a utilizar y los requerimientos técnicos.

## 1. Estilo Visual y Dirección de Arte (Estilo Principal)

El diseño debe basarse en un estilo **minimalista, editorial y de alto contraste**, inspirado en despachos de abogados boutique modernos.

* **Contenedores de Imagen:** Usa rectángulos con bordes muy redondeados (border-radius pronunciado, estilo píldora o tarjetas suaves) para las fotografías principales.
* **Elementos Gráficos:** Incorpora acentos geométricos sutiles. Usa arreglos de "cuadrados negros" (estilo píxel abstracto) en las esquinas y líneas diagonales o barras inclinadas (`/`) como separadores sutiles de contenido.
* **Espaciado (Whitespace):** Uso generoso de márgenes y padding. El diseño debe respirar, dando protagonismo a la tipografía y a la información.
* **Botones:** Estilo "píldora" (completamente redondeados). Minimalistas, con iconos sutiles (como una flecha diagonal `↗`).

## 2. Paleta de Colores

* **Fondo Principal (Modo Claro):** Blanco puro (`#FFFFFF`) y Crema/Beige muy sutil (`#F9F8F6`) para diferenciar secciones.
* **Texto Principal:** Negro profundo o Carbón (`#111111`) para máxima legibilidad.
* **Acento Primario:** Verde Bosque Oscuro (`#143628` o `#1B4332`). Usado en tarjetas de valores, acentos y hover states.
* **Acentos Secundarios:** Tonos pastel muy tenues (verde agua, lavanda, melocotón, amarillo pálido) usados únicamente como pequeños círculos superpuestos decorativos.
* **Modo Oscuro (Dark Mode):**
  * Fondo: Negro profundo (`#0A0A0A`) o Gris Carbón (`#121212`).
  * Texto: Blanco humo (`#F5F5F5`).
  * Contenedores/Tarjetas: Gris muy oscuro (`#1E1E1E`).

## 3. Tipografía

* **Títulos (Headings):** Fuente Sans-Serif limpia, geométrica y de peso medio/audaz (ej. *Inter, Helvetica Neue*) combinada con una fuente Serif elegante para citas (ej. *Playfair Display*). Títulos grandes y audaces.
* **Cuerpo de Texto (Body):** Sans-Serif altamente legible (16px-18px), con buen interlineado (1.6).

## 4. Contenido Real y Estructura de Secciones

Usa **EXACTAMENTE** esta información para rellenar los textos de la maqueta:

1. **Header (Navegación):** 
   * Logo/Texto: "Lic. Verónica Paniagua"
   * Menú: Inicio, Servicios, Poderes, Contacto. 
   * Botón: "Llámanos" (Enlace a tel:+13103863785).

2. **Hero Section:**
   * **Título principal:** Abogado y Notario de El Salvador en EE.UU.
   * **Subtítulo:** Lic. Verónica Paniagua. Autorizada por la Corte Suprema de Justicia de El Salvador. Elaboración y autorización de documentos notariales que surten efectos en El Salvador.
   * **Ubicación destacada:** Atendiendo en Los Ángeles, estado de California y sus alrededores.
   * **CTA Primario:** "Conoce nuestros servicios ↗"

3. **Sección Destacada: Especialidad en Poderes:**
   * **Título:** ¿Necesitas hacer un poder legal para El Salvador? Estamos aquí para ayudarte.
   * **Lista de tipos de poderes (usa tarjetas o checks):** 
     * Poderes Judiciales con cláusula especial
     * Poder General Administrativo
     * Poderes Especiales
   * **Nota:** Atención profesional, rápida y válida en El Salvador.

4. **Áreas de Práctica / Todos los Servicios:**
   * Layout de cuadrícula (grid) limpio listando:
     * Compra - Ventas
     * Testamentos
     * Herencias
     * Apostillas
     * Declaraciones Juradas
     * Adecuación del nombre
     * Reconocimiento de hijos
     * Traducciones
     * Rectificación de partida de nacimiento

5. **Cita / Filosofía (Visualmente impactante en tipografía Serif):**
   * "Atención profesional, rápida y válida en El Salvador. Será un placer atenderte."

6. **Sección de Contacto y Ubicación (Con Mapa):**
   * **Teléfono:** +1 (310) 386-3785
   * **Email:** veronicapaniagua1978@gmail.com
   * **Dirección:** 1605 W Olympic Blvd, Edificio La Curacao, Nivel 9, Suite 9085, Los Ángeles, CA 90015, United States.
   * **Espacio para Mapa:** Un contenedor (div) responsivo donde se montará el mini-mapa interactivo.

7. **Footer:**
   * Fondo negro profundo. Reitera contacto, dirección y derechos reservados.

## 5. Requerimientos Técnicos Especiales

* **Integración de Mini-Mapa Gratuito (IMPORTANTE):** 
  * En la sección de contacto, incluye el código JavaScript, HTML y CSS necesario para renderizar un mapa interactivo utilizando **Leaflet.js** y la capa de mapas gratuita de **OpenStreetMap** (Evita usar Google Maps para no requerir API Keys de pago).
  * **Coordenadas a cargar:** Centra el mapa y coloca un marcador (pin) en las coordenadas aproximadas de la dirección: **Latitud: `34.0515` , Longitud: `-118.2750`**.
  * Asegúrate de incluir las etiquetas `<link>` y `<script>` de los CDNs de Leaflet en el `<head>`.
* **Diseño Responsivo (Mobile-First):** Asegurar que las imágenes, el grid de servicios, y especialmente el contenedor del mini-mapa Leaflet se adapten perfectamente a pantallas móviles.
* **Internacionalización (i18n):** Preparar la estructura (toggle de ES/EN en el header) para que el sitio soporte traducción fluida.
* **Dark Mode Nativo:** Proporcionar las variables de color CSS (ej. `:root` y `[data-theme="dark"]`) para que el cambio entre modo claro y oscuro sea fluido.