# Manual: por qué usamos `flex` en `bice2.html`

## Objetivo
En `bice2.html` usamos **Flexbox** para ordenar el contenido de forma simple, alineada y responsive, especialmente en la sección principal que combina:

- texto y breadcrumb a la izquierda,
- imagen a la derecha,
- botón y elementos decorativos,
- adaptación a tablet y móvil.

---

## Componentes donde usamos `flex`

### 1. `.bice-layout__container`
```css
display: flex;
align-items: center;
justify-content: center;
```
**Por qué se usa:**
- centra el bloque principal dentro del contenedor,
- ayuda a mantener la sección alineada vertical y horizontalmente,
- evita depender de márgenes manuales más complejos.

---

### 2. `.bice-layout__content`
```css
display: flex;
align-items: stretch;
gap: 32px;
```
**Por qué se usa:**
- crea la estructura de **dos columnas**: contenido izquierdo + imagen derecha,
- mantiene separación consistente con `gap`,
- hace más fácil cambiar el layout en responsive.

En tablet y móvil cambia a:
```css
flex-direction: column;
```
Esto permite apilar primero la imagen y luego el texto sin reescribir toda la estructura.

---

### 3. `.bice-layout__left` y `.bice-layout__right`
```css
display: flex;
align-items: center;
justify-content: center;
```
**Por qué se usa:**
- centra el contenido interno de cada columna,
- mantiene alturas y alineaciones más estables,
- facilita que ambas zonas se comporten de forma uniforme.

En el bloque izquierdo además se ajusta:
```css
align-items: flex-start;
justify-content: flex-start;
```
para que el texto quede alineado arriba e izquierda, como corresponde a una sección de lectura.

---

### 4. `.bice-layout__left-content`
```css
display: flex;
flex-direction: column;
align-items: flex-start;
gap: 24px;
```
**Por qué se usa:**
- organiza los elementos en vertical: breadcrumb, título, descripción, botón e imagen decorativa móvil,
- deja un espaciado uniforme entre ellos,
- evita usar márgenes individuales en cada bloque.

---

### 5. `.bice-layout__left .btn`
```css
display: flex;
justify-content: center;
align-items: center;
```
**Por qué se usa:**
- centra perfectamente el texto del botón,
- asegura buena alineación aunque cambie el padding o el alto,
- deja preparado el botón para futuros iconos si se agregan.

---

## Reglas de `flex` complementarias
También se usan propiedades asociadas a Flexbox para controlar comportamiento y tamaño:

- `flex: 1 0 0;` en `.bice-layout__decoration`
- `flex: 1 1 auto;` en `.bice-layout__left`
- `flex: 0 0 364px;` en `.bice-layout__right`
- `align-self: flex-end;` en `.bice-layout__vector-mobile`

**Por qué ayudan:**
- permiten repartir el espacio disponible,
- fijar anchos cuando hace falta,
- alinear elementos concretos sin alterar todo el contenedor.

---

## Ventajas de usar `flex` en este diseño

1. **Maquetación más limpia**  
   No necesitamos floats ni hacks de posicionamiento.

2. **Mejor responsive**  
   Cambiar de dos columnas a una columna es directo con `flex-direction: column`.

3. **Alineación consistente**  
   Texto, botón e imagen quedan centrados o alineados según necesidad.

4. **Menos CSS repetido**  
   `gap`, `align-items` y `justify-content` resuelven varios problemas a la vez.

5. **Mantenimiento más fácil**  
   Si mañana cambia el orden o tamaño de los bloques, Flexbox permite ajustarlo rápido.

---

## Conclusión
Usamos `flex` en estos componentes porque es la forma más práctica de:

- construir el layout en columnas,
- alinear contenido,
- controlar espaciado,
- y adaptar la sección a distintos tamaños de pantalla.

En este caso, `flex` no es solo decorativo: es la base del comportamiento visual y responsive de `bice2.html`.

---

## Bootstrap y lo que se usa en esta vista
Además del CSS personalizado, esta vista aprovecha algunas clases de **Bootstrap** para resolver estructura y espaciado base.

### Clases Bootstrap identificadas

#### 1. `container`
Se usa en:
```html
<div class="container">
```
**Para qué sirve:**
- centra el contenido horizontalmente,
- aplica un ancho máximo responsivo,
- ayuda a mantener la maqueta ordenada dentro de la página.

#### 2. `py-4`
Se usa en:
```html
<section class="bice-layout py-4">
```
**Para qué sirve:**
- agrega padding vertical (`padding-top` y `padding-bottom`),
- da aire visual a la sección sin escribir CSS adicional.

### Clase `btn`: uso mixto
También aparece la clase:
```html
<button class="btn" type="button">Iniciar abono</button>
```
`btn` es un nombre común de Bootstrap, pero en este archivo su apariencia está definida principalmente por CSS propio:

```css
.bice-layout__left .btn {
  display: flex;
  min-height: 40px;
  padding: 16px 32px;
  border-radius: 8px;
  background: var(--Primary-Blue-50, #1976D2);
}
```

**Esto significa que:**
- se reutiliza una convención conocida (`btn`),
- pero el estilo final del botón está personalizado para este diseño,
- no depende solo del estilo visual por defecto de Bootstrap.

### Por qué combinar Bootstrap con CSS propio
Esta combinación se usa porque permite:

1. **Aprovechar utilidades rápidas** como `container` y `py-4`.
2. **Mantener consistencia** con layouts comunes del proyecto.
3. **Personalizar el diseño** cuando la maqueta requiere medidas, alineaciones y estilos más específicos.

## Resumen final
En `bice2.html` Bootstrap aporta principalmente:
- estructura base,
- espaciado rápido,
- y convenciones reutilizables.

Mientras tanto, **Flexbox y el CSS personalizado** resuelven la mayor parte del comportamiento visual, la alineación interna y la adaptación responsive del componente.
