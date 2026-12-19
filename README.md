---
name: "Cine Lumiere"
description: "Sistema de diseño editorial para taquilla y cartelera de cine independiente sobre papel crema, verde bosque y acento terracota."
---
git 
## Overview

Cine Lumière combina la calidez de una cartelera impresa en papel crema con la precisión funcional de una taquilla moderna. La interfaz está pensada para espectadores que buscan funciones disponibles, comparan horarios y compran sus boletas sin fricción, tanto en escritorio como en teléfono móvil.

El estilo visual mezcla una estética **editorial clásica** (tipografía serif de alto contraste y esquinas nítidas de 4px inspiradas en boletos impresos) con una estructura **moderna y clara** de alto contraste sobre superficies claras.

## Colors

La paleta parte de una superficie papel crema (`#FBF9F4`) para reducir el deslumbramiento, combinada con verde bosque (`#013626` / `#1E4D3B`) como color primario institucional y terracota (`#A23E18`) para resaltar estrenos y funciones destacadas.

- **Primary:** Verde bosque profundo para encabezados, botones principales y bordes de tarjetas activas.
- **Secondary:** Terracota cálido para insignias de estreno, funciones destacadas y llamados secundarios.
- **Success / Error:** Estados semánticos claros acompañados siempre de texto descriptivo.

```yaml
colors:
  success: "#1B5E20"
  on-success: "#FFFFFF"
  success-container: "#E8F5E9"
  on-success-container: "#1B5E20"
  light:
    primary: "#013626"
    on-primary: "#FFFFFF"
    primary-container: "#1E4D3B"
    on-primary-container: "#8CBDA6"
    secondary: "#A23E18"
    on-secondary: "#FFFFFF"
    secondary-container: "#FE8357"
    on-secondary-container: "#6F2000"
    tertiary: "#4C2120"
    on-tertiary: "#FFFFFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FBF9F4"
    on-background: "#1B1C19"
    surface: "#FBF9F4"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F5F3EE"
    surface-container: "#F0EEE9"
    surface-container-high: "#EAE8E3"
    on-surface: "#1B1C19"
    on-surface-variant: "#414944"
    outline: "#717974"
    outline-variant: "#C0C9C2"
  dark:
    primary: "#A0D1B9"
    on-primary: "#033827"
    primary-container: "#1E4D3B"
    on-primary-container: "#8CBDA6"
    secondary: "#FFB59C"
    on-secondary: "#5C1900"
    error: "#FFB4AB"
    on-error: "#690005"
    background: "#131411"
    on-background: "#E4E2DD"
    surface: "#131411"
    surface-container-lowest: "#0E0E0C"
    surface-container-low: "#1B1C19"
    surface-container: "#1F201D"
    surface-container-high: "#2A2A27"
    on-surface: "#E4E2DD"
    on-surface-variant: "#C0C9C2"
    outline: "#8A938D"
    outline-variant: "#414944"
```

## Typography

Se utiliza una dupla tipográfica contrastada: **Playfair Display** aporta carácter cinematográfico a los títulos de cartelera y secciones, mientras **Poppins** garantiza legibilidad inmediata en formularios, horarios y controles. **Source Code Pro** se reserva para códigos de sala, horarios y datos tabulares.

```yaml
typography:
  display-lg:
    fontFamily: "Playfair Display"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Playfair Display"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Poppins"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Poppins"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Poppins"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Poppins"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Poppins"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

La página usa una cuadrícula fluida centrada de ancho máximo `1120px` en escritorio, con tres columnas para las tarjetas de cartelera en escritorio (`>= 900px`), dos columnas en tableta (`600px–899px`) y una columna en móvil (`< 600px`). Todo el espaciado sigue una escala base de `8px` (`4px` para microajustes).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Se emplea una estrategia plana con **bordes nítidos y sombra sólida ligera** (`2px 2px 0px`) inspirada en boletos de taquilla impresos. Las tarjetas destacadas aumentan el grosor del borde a `2.5px` con acento terracota para distinguirse sin depender únicamente del color.

## Shapes

Esquinas nítidas de `4px` en botones, entradas de formulario y tarjetas, reforzando la estética de boleto impreso.

```yaml
rounded:
  sm: 2px
  DEFAULT: 4px
  md: 4px
  lg: 6px
  full: 9999px
```

## Motion & Micro-interaction

Las transiciones son rápidas y precisas: cambios de estado en botones y tarjetas responden en `120ms`, sin animaciones decorativas continuas, respetando `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tono:** Cercano, claro y directo, en español natural.
- **Mayúsculas:** Oración normal (*Sentence case*) en encabezados, botones y etiquetas.
- **Acciones:** Verbos concretos (*Comprar boleta*, *Agregar película*, *Confirmar compra*).
- **Mensajes de estado:** Todo mensaje de error o confirmación explica qué ocurrió y cuál es el siguiente paso, con texto claro además del color.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
