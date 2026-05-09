# ContaUp Landing Page - Documentación Completa

## 📋 Índice

1. [Descripción General](#descripción-general)
2. [Estructura del Proyecto](#estructura-del-proyecto)
3. [Tecnologías Utilizadas](#tecnologías-utilizadas)
4. [Guía de Componentes](#guía-de-componentes)
5. [Sistema de Diseño](#sistema-de-diseño)
6. [Configuración](#configuración)
7. [Comandos Disponibles](#comandos-disponibles)
8. [Cambios Realizados](#cambios-realizados)

---

## Descripción General

Esta es la landing page de **ContaUp**, un software de contabilidad inteligente con automatización avanzada. El objetivo principal es superar visualmente a competidores como SICONTA y Konta, comunicando claramente el valor diferencial: **la automatización**.

### Características Clave

- ⚡ **Sección de Automatización destacada** - El diferenciador principal vs competidores
- 🎨 **Diseño dark mode premium** - Oscuro profesional con acentos azul/verde
- 📱 **100% responsive** - Funciona en móvil, tablet y desktop
- 🚀 **Ultra rápido** - HTML estático generado por Astro
- 🎭 **Animaciones suaves** - View Transitions API + scroll reveal + hover effects
- 🤖 **Chatbot IA + WhatsApp** - Botones flotantes de contacto

---

## Estructura del Proyecto

```
contaup-landing/
├── src/
│   ├── components/           # Componentes reutilizables de UI
│   │   ├── Navbar.astro     # Barra de navegación fija (blanca)
│   │   ├── HeroSection.astro # Sección principal (hero)
│   │   ├── PainPointsSection.astro # Sección de puntos de dolor
│   │   ├── HowItWorksSection.astro # Cómo funciona
│   │   ├── FeaturesSection.astro # Características del producto
│   │   ├── AutomationSection.astro # ⭐ SECCIÓN DESTACADA
│   │   ├── TargetAudienceSection.astro # Para quién (6 audiencias)
│   │   ├── SocialProofSection.astro # Testimonios
│   │   ├── DemoSection.astro # Demo interactiva
│   │   ├── PricingSection.astro # Planes de precios
│   │   ├── FAQSection.astro # Preguntas frecuentes
│   │   ├── FinalCTASection.astro # Llamada a la acción final
│   │   ├── Footer.astro     # Pie de página
│   │   ├── ChatBubble.astro # Botones flotantes (WhatsApp + IA)
│   │   └── ChatWindow.astro # Ventana del chat
│   ├── layouts/             # Plantillas base
│   │   └── Layout.astro     # HTML base + meta tags
│   ├── pages/               # Rutas/páginas
│   │   └── index.astro     # Página principal
│   └── styles/              # Estilos globales
│       └── global.css       # Configuración de Tailwind
├── public/                  # Archivos estáticos
│   ├── imag/                # Imágenes de secciones y logos de cards
│   │   ├── Freelancers.png
│   │   ├── PyMEs.png
│   │   ├── Despachos.png
│   │   ├── E-commerce.png
│   │   ├── Nuevos_negoccios..png
│   │   ├── Repartidores..png
│   │   ├── chatbot.png
│   │   ├── dashboard.png
│   │   ├── contadores.png
│   │   ├── Facturacion_CFDI.png
│   │   └── ...
│   └── images/              # Más imágenes
│       └── whatsapp.png     # Icono de WhatsApp
├── imag/                    # Imágenes originales (fuente)
│   ├── Freelancers.png
│   ├── PyMEs.png
│   ├── Despachos.png
│   ├── E-commerce.png
│   ├── Nuevos_negoccios..png
│   ├── Repartidores..png
│   └── ...
├── astro.config.mjs         # Configuración de Astro
├── tailwind.config.mjs      # Configuración de Tailwind
├── package.json             # Dependencias npm
└── README.md                # Este archivo
```

---

## Tecnologías Utilizadas

### Astro v6.x

**¿Qué es?** Framework web que genera HTML estático ultra-rápido.

**¿Por qué se usa?**
- Cero JavaScript por defecto (velocidad máxima)
- Componentes simples estilo JSX
- View Transitions API integrada
- Perfecto para landing pages (SEO + velocidad)

### Tailwind CSS v4.x

**¿Qué es?** Framework de CSS utilitario para estilos inline.

---

## Sistema de Diseño

### Paleta de Colores (Actualizada)

| Nombre | Hex | Tailwind | Uso |
|--------|-----|----------|-----|
| Brand Blue | #1B6BB0 | `brand-blue` | Botones primarios, acentos principales |
| Brand Green | #6B8C3E | `brand-green` | Botones secundarios, highlights, badges |
| Brand Dark | #0A0A0A | `brand-dark` | Fondo oscuro (reemplaza slate-950) |
| Brand Muted | #8A9A7A | `brand-muted` | Textos secundarios, subtítulos |
| Primary Blue (Sky) | #1B6BB0 | `sky-500` | CTAs principales |
| Secondary Green (Emerald) | #6B8C3E | `emerald-500` | Éxito, automatización |

### Tipografía

**Font principal:** Sistema (Tailwind usa `font-sans` por defecto)

**Tamaños:**
- Hero título: `text-4xl sm:text-5xl lg:text-7xl`
- Sección título: `text-3xl sm:text-4xl`
- Card título: `text-xl`
- Cuerpo: `text-lg` / `text-base`
- Pequeño: `text-sm`

---

## Guía de Componentes

### Componentes Principales

1. **Navbar.astro** - Navegación fija con fondo blanco/gris claro
2. **HeroSection.astro** - Sección principal con botón "Tu primer mes, sin costo."
3. **PainPointsSection.astro** - Sección de problemas/puntos de dolor
4. **HowItWorksSection.astro** - Cómo funciona ContaUp
5. **FeaturesSection.astro** - Características del producto
6. **AutomationSection.astro** - ⭐ SECCIÓN DESTACADA - Automatización
7. **TargetAudienceSection.astro** - 6 audiencias target (1 columna, diseño encimado, scroll reveal, hover pop-out)
8. **SocialProofSection.astro** - Testimonios y estadísticas
9. **DemoSection.astro** - Demo interactiva
10. **PricingSection.astro** - Planes de precios
11. **FAQSection.astro** - Preguntas frecuentes
12. **FinalCTASection.astro** - Llamada a la acción final
13. **Footer.astro** - Pie de página
14. **ChatBubble.astro** - Botones flotantes (WhatsApp + IA)
15. **ChatWindow.astro** - Ventana del chat

---

## Cambios Realizados

### 1. Paleta de Colores Actualizada

Se actualizó el archivo `tailwind.config.mjs` con los colores del logo de ContaUp:

```javascript
colors: {
  brand: {
    blue: '#1B6BB0',
    green: '#6B8C3E',
    dark: '#0A0A0A',
    muted: '#8A9A7A',
  },
  sky: { 500: '#1B6BB0', 400: '#1B6BB0', 600: '#155a94' },
  emerald: { 500: '#6B8C3E', 400: '#6B8C3E', 600: '#5a7534' },
}
```

### 2. Navbar Actualizado

- Fondo cambiado a blanco/gris claro: `bg-white/90`
- Bordes: `border-b border-gray-200`
- Links en gris oscuro: `text-gray-700`
- Hover en brand-blue: `hover:text-brand-blue`

### 3. Hero Section - Botón Principal

- Botón cambiado de "Prueba gratis 14 días" y "Ver demo" a un solo botón:
- Texto: "🚀 Tu primer mes, sin costo."
- Gradiente: `bg-gradient-to-r from-brand-blue to-brand-green`
- Tamaño grande: `text-2xl px-10 py-5`
- Efecto hover con escala: `hover:scale-105`
- Dirige a: `#contacto`

### 4. Botones Flotantes (ChatBubble.astro)

Se agregaron dos botones flotantes en la esquina inferior derecha:

#### WhatsApp:
- Icono: `/images/whatsapp.png` (copiado a `public/images/`)
- Color: Verde WhatsApp `#25D366`
- Etiqueta: "Contacta por WhatsApp"
- Enlace: `https://wa.me/527712594317`

#### Chat IA:
- Icono: 🤖
- Gradiente: `from-brand-blue to-brand-green`
- Etiqueta: "Habla con Nuestra IA"
- Funcionalidad: Abre ventana de chat

Ambos tienen diseño horizontal con etiqueta visible.

### 5. Target Audience - Rediseño Completo

La sección "Para quién" se rediseñó completamente:

#### Layout
- **Antes:** 3 columnas x 2 filas (grid)
- **Ahora:** 1 columna x 6 filas con efecto encimado (stacked cards)
- Cada card se superpone -3rem sobre la anterior
- Z-index decreciente de arriba a abajo

#### Imágenes por Card
Se copiaron logos desde `imag/` a `public/imag/` y se asignaron a cada audiencia:

| Card | Imagen |
|------|--------|
| Freelancers | `/imag/Freelancers.png` |
| PyMEs | `/imag/PyMEs.png` |
| Despachos | `/imag/Despachos.png` |
| E-commerce | `/imag/E-commerce.png` |
| Nuevos Negocios | `/imag/Nuevos_negoccios..png` |
| Repartidores | `/imag/Repartidores..png` |

Cada logo se muestra en un contenedor de 128px con gradiente `from-brand-blue/10 to-brand-green/10` y bordes redondeados.

#### Scroll Reveal
- Implementado con IntersectionObserver
- Cada card aparece con fade + slide-up + scale al hacer scroll
- Delay progresivo de 0.1s por card
- Transición: `cubic-bezier(0.16, 1, 0.3, 1)` para efecto elástico suave

#### Hover Pop-out
Al pasar el mouse sobre una card:
- Z-index salta a 999 (se pone al frente de todas)
- Escala a 1.06 con translateY(-8px)
- Sombra más pronunciada: `0 25px 50px -12px`
- Borde con acento brand-blue

#### Decoración
- Fondo con blur circles decorativos (brand-blue y brand-green)
- Número secuencial (01-06) en badge con gradiente
- Badge de métrica con gradiente
- Subtítulo visible en desktop
- Descripción truncada con `truncate`

### 6. Imagen de WhatsApp

- Original: `C:\Users\Héctor\Downloads\contaup-landing\imag\whatsapp.png`
- Copiada a: `C:\Users\Héctor\Downloads\contaup-landing\public\images\whatsapp.png`

---

## Comandos Disponibles

### Desarrollo Local

```bash
# Iniciar servidor de desarrollo
npm run dev

# Con IP de red accesible (para probar en móvil)
npm run dev -- --host
```

**URL por defecto:** http://localhost:4321/

### Producción

```bash
# Generar build estático
npm run build

# Previsualizar build localmente
npm run preview
```

---

**Actualizado:** Mayo 2026
**Framework:** Astro 6.x + Tailwind CSS 4.x
**Propósito:** Landing page de ContaUp - Software de contabilidad inteligente
