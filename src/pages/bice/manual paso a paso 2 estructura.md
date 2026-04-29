## Paso a paso: cómo se armó `bice2.html`

A continuación está el orden lógico en que se construyó el bloque, de afuera hacia adentro.

### 1. Se definió el contexto dinámico con Liquid
Primero se declararon variables como:

```liquid
{% assign context = vars.contexto %}
{% assign type = vars.tipo %}
{% assign slug = vars.slug %}
{% assign entry = spaces['bice-inversiones'].types['abono-caja-banner'].entries | first %}
```

**¿Para qué sirve esto?**
- traer el contenido dinámico,
- obtener título, bajada e imagen,
- y dejar lista la información antes de pintar la estructura visual.

---

### 2. Se creó la sección raíz
Luego se armó el wrapper principal:

```html
<section class="bice-layout py-4">
```

**Qué se aplicó aquí primero:**
- una clase propia (`bice-layout`) para controlar todo el bloque,
- y `py-4` para darle padding vertical rápido con Bootstrap.

Después en CSS se reforzó con:

```css
.bice-layout {
  background: transparent;
}
```

---

### 3. Se centró el contenido con `.container`
Dentro de la sección se usó:

```html
<div class="container">
```

Y luego se aplicó este CSS:

```css
.bice-layout > .container {
  margin-left: auto;
  margin-right: auto;
}
```

**Esto fue lo segundo importante en estilos** porque:
- centra horizontalmente el bloque,
- hace que la maqueta no quede pegada al borde,
- y deja una base de ancho controlado.

---

### 4. Se armó el contenedor principal del layout
Después se creó:

```html
<div class="bice-layout__container">
```

Y ahí se aplicaron las reglas estructurales grandes:

```css
.bice-layout__container {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 375px;
  padding: 0 24px;
  max-width: 1536px;
  margin-left: auto;
  margin-right: auto;
  box-sizing: border-box;
}
```

**Qué se logró aquí:**
- `position: relative` permitió posicionar la decoración con `absolute`,
- `display: flex` convirtió al bloque en el contenedor principal,
- `max-width` y `min-height` fijaron la escala del diseño,
- `padding` dio respiración lateral.

---

### 5. Se agregó la decoración lateral
Después se insertó este bloque:

```html
<div class="bice-layout__decoration" aria-hidden="true">
```

con su SVG adentro.

Y luego su estilo:

```css
.bice-layout__decoration {
  position: absolute;
  left: 0;
  top: 50%;
  width: 16px;
  height: 295px;
  transform: translateY(-50%);
}
```

**Se hizo después del contenedor principal** porque depende de que el padre tenga `position: relative`.

---

### 6. Se dividió el contenido en dos columnas
Luego se construyó:

```html
<div class="bice-layout__content">
```

con este CSS:

```css
.bice-layout__content {
  width: 100%;
  max-width: 1216px;
  min-height: 375px;
  display: flex;
  align-items: stretch;
  gap: 32px;
  margin-left: 10px;
}
```

**Este fue el siguiente paso clave**, porque aquí se definió la grilla principal:
- columna izquierda = texto,
- columna derecha = imagen,
- separación entre ambas con `gap: 32px`.

---

### 7. Se construyeron las columnas izquierda y derecha
Después se agregaron:

```html
<div class="bice-layout__left">...</div>
<div class="bice-layout__right">...</div>
```

Y se les aplicó primero un estilo compartido:

```css
.bice-layout__left,
.bice-layout__right {
  min-height: 375px;
  display: flex;
  align-items: center;
  justify-content: center;
}
```

Luego se especializó cada lado.

#### Lado izquierdo
```css
.bice-layout__left {
  width: 590px;
  padding-top: 64px;
  padding-bottom: 64px;
  align-items: flex-start;
  justify-content: flex-start;
}
```

#### Lado derecho
```css
.bice-layout__right {
  width: 594px;
}
```

**Primero** se definió la base común; **después** se ajustó cada columna según su función.

---

### 8. Se ordenó el contenido interno de la izquierda
Dentro de la columna izquierda se creó:

```html
<div class="bice-layout__left-content">
```

con:

```css
.bice-layout__left-content {
  width: 100%;
  align-self: stretch;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
}
```

**Qué se hizo aquí:**
- apilar breadcrumb, título, descripción y botón,
- mantener separación vertical uniforme,
- evitar márgenes manuales entre cada elemento.

---

### 9. Se estilizaron los contenidos reales
Una vez lista la estructura, se aplicó el estilo de los elementos internos:

#### Título
```css
.bice-layout__left .title {
  font-size: 32px;
  font-weight: 600;
  line-height: 150%;
}
```

#### Descripción
```css
.bice-layout__description {
  font-size: 18px;
  font-weight: 400;
  line-height: 150%;
}
```

#### Botón
```css
.bice-layout__left .btn {
  display: flex;
  min-height: 40px;
  padding: 16px 32px;
  border-radius: 8px;
  background: var(--Primary-Blue-50, #1976D2);
}
```

**Este paso vino después** de definir el layout, porque primero se necesita saber dónde vive cada elemento y cuánto espacio tiene.

---

### 10. Se armó el bloque visual derecho
En la derecha se creó:

```html
<div class="bice-layout__media">
  <img class="bice-layout__image" />
  <img class="bice-layout__vector" />
</div>
```

Y luego se aplicó:

```css
.bice-layout__media {
  position: relative;
  width: 485px;
  height: 364px;
}

.bice-layout__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.bice-layout__vector {
  position: absolute;
  left: -71.111px;
  top: 40px;
}
```

**Orden aplicado aquí:**
1. primero el contenedor `.bice-layout__media`,
2. luego la imagen principal,
3. al final el vector decorativo encima.

---

### 11. Se añadieron los ajustes responsive
Al final se agregaron varios `@media`.

#### Desktop grande
Se fijaron tamaños más exactos:
- ancho total de `1536px`,
- imagen de `485x364`.

#### Desktop intermedio
Se ajustaron anchos sin romper la proporción.

#### Tablet
Se cambió el layout a columna:

```css
.bice-layout__content {
  flex-direction: column;
}
```

#### Mobile
Se apilaron los bloques, se ocultó la decoración lateral y se mostró `bice-layout__vector-mobile`.

**Esto se hizo al final** porque el responsive siempre se construye sobre una base desktop ya estable.

---

## Resumen del orden real de construcción

1. Variables dinámicas con Liquid
2. `<section class="bice-layout py-4">`
3. `<div class="container">`
4. `.bice-layout__container`
5. `.bice-layout__decoration`
6. `.bice-layout__content`
7. `.bice-layout__left` y `.bice-layout__right`
8. `.bice-layout__left-content`
9. título, descripción y botón
10. `.bice-layout__media`, imagen y vector
11. media queries responsive

---

## Idea clave
La construcción se hizo **de afuera hacia adentro**:

- primero la **estructura principal**,
- luego la **distribución en columnas**,
- después el **contenido interno**,
- y al final los **ajustes responsive**.

Esa es la lógica más ordenada para maquetar un bloque como `bice2.html`. 
