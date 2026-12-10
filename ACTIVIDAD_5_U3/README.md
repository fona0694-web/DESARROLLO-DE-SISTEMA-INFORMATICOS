# Design System - Rescate y Adopción Animal

## Descripción

Biblioteca de componentes UI reutilizables para el Sistema
de Control de Rescate y Adopción Animal, desarrollada
mediante HTML5 y CSS3 puro.

## Componentes desarrollados

- Botones primarios, secundarios y de peligro.
- Campos de texto y listas desplegables.
- Tarjetas de información de animales.
- Indicadores de prioridad alta, media y baja.

## Guía de uso

Para utilizar los componentes, se debe vincular el archivo
style.css con el documento HTML.

Clases CSS disponibles:

- btn: estilo general de los botones.
- btn-primario: acciones principales.
- btn-secundario: acciones complementarias.
- btn-peligro: acciones de eliminación.
- campo: campos de formulario.
- tarjeta: contenedores de información.
- badge: indicadores de prioridad.
- prioridad-alta: urgencia alta.
- prioridad-media: urgencia media.
- prioridad-baja: urgencia baja.


## Ejemplos de reutilización

### Vinculación del archivo CSS

```html
<link rel="stylesheet" href="style.css">
```

### Botón primario

```html
<button class="btn btn-primario">Reportar rescate</button>
```

### Campo de texto

```html
<label for="nombre">Nombre:</label>
<input type="text" id="nombre" class="campo">
```

### Tarjeta de información

```html
<div class="tarjeta">
    <h3>Max</h3>
    <p>Estado: Rescatado</p>
</div>
```

### Indicador de prioridad

```html
<span class="badge prioridad-alta">Alta</span>
```

## Diseño adaptable

Se utilizan dimensiones porcentuales, unidades relativas
y media queries para adaptar los componentes a diferentes
tamaños de pantalla.

## Accesibilidad

Se utilizan etiquetas descriptivas, contrastes de colores,
indicadores de texto y pseudoclases hover y focus.

## Tecnologías utilizadas

- HTML5.
- CSS3.
- Visual Studio Code.
- Git.
- GitHub.

## Autor

Franklin Oña

Universidad Técnica de Manabí.
Desarrollo de Sistemas Informáticos.
Unidad 3 - Actividad 5.
