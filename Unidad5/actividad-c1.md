# Actividad C1 · Navega sin ratón

**Unidad 5 · Accesibilidad Web**

## Requisitos de finalización

**Apertura:** miércoles, 9 de diciembre de 2026, 00:00  
**Cierre:** miércoles, 16 de diciembre de 2026, 00:00

## Enunciado

1. Desconecta (o no toques) el ratón y entra en una web que uses a menudo: una tienda online, la web de tu ayuntamiento o de tu banco.
2. Intenta completar una tarea sencilla solo con `Tab`, `Shift+Tab`, `Enter`, `Espacio` y `Escape` (por ejemplo, llegar a la página de contacto).
3. Anota: ¿se ve siempre dónde está el foco? ¿Hay algo a lo que no puedas llegar? ¿Existe un enlace «Saltar al contenido»?
4. Compara con un compañero o compañera: ¿qué web ha sido más fácil de usar sin ratón, y por qué?

## Resolución

**Web analizada:** [es.wikipedia.org](https://es.wikipedia.org/wiki/Wikipedia:Portada)  
**Tarea:** llegar a la sección de Ayuda/Contacto usando solo el teclado.  
**Navegador:** Chromium, sin usar el ratón.

## Capturas de las pruebas

### Tab

Primer `Tab`: aparece el enlace «Ir al contenido».

![Wikipedia con el enlace «Ir al contenido» visible](capturas/01-tab.png)

### Shift + Tab

Desde el buscador, `Shift` + `Tab` retrocede al logo y muestra el foco.

![Wikipedia con el logo enfocado tras pulsar Shift y Tab](capturas/02-shift-tab.png)

### Enter

`Enter` activa el enlace de salto y lleva al contenido principal.

![Wikipedia mostrando el contenido principal tras pulsar Enter](capturas/03-enter.png)

### Espacio

`Espacio` desplaza la página hacia abajo.

![Wikipedia desplazada tras pulsar la barra espaciadora](capturas/06-espacio.png)

### Escape

`Escape` cierra las sugerencias del buscador.

**Antes**

![Buscador de Wikipedia con las sugerencias abiertas](capturas/07-escape-antes.png)

**Después**

![Buscador de Wikipedia con las sugerencias cerradas tras pulsar Escape](capturas/08-escape-despues.png)

## 3. Observaciones

- **¿Se ve siempre dónde está el foco?** Sí. Wikipedia aplica un contorno azul (`outline: solid 2px #36c`) mediante `:focus-visible`, y el enlace de salto se hace visible al recibir el foco. Se aprecia en «Ir al contenido», en el logo y en el buscador.
- **¿Hay algo a lo que no puedas llegar?** No se detecta nada inaccesible en el recorrido principal: se puede llegar al contenido, al buscador, a los menús y a «Ayuda». El problema es la cantidad de paradas intermedias, porque los menús de idiomas, herramientas, apariencia y navegación obligan a pulsar `Tab` muchas veces.
- **¿Existe un enlace «Saltar al contenido»?** Sí. Es el primer elemento del `<body>`: `<a class="mw-jump-link" href="#bodyContent">Ir al contenido</a>`. Está oculto hasta que recibe el foco y, al pulsar `Enter`, lleva al contenido principal.
- **¿Hay trampas de foco?** No se ha encontrado ninguna en el flujo principal. Los menús y las sugerencias del buscador se pueden cerrar con `Escape`, y se puede seguir tabulando sin quedar atrapado.

## 4. Comparación

Frente a una tienda online compleja como Amazon o PcComponentes, Wikipedia ha sido más fácil de usar sin ratón:

| Aspecto | Wikipedia | Tienda online compleja |
|---|---|---|
| Estructura | Navegación estable y pocos menús principales. | Megamenús, filtros, carruseles y recomendaciones. |
| Saltar al contenido | Enlace visible al enfocar, al inicio del cuerpo. | Puede existir, pero hay muchos más controles antes de llegar al contenido. |
| Capas y ventanas | Pocas capas; las sugerencias se cierran con `Escape`. | Avisos de cookies, diálogos y paneles que pueden interceptar el foco. |
| Número de paradas | Moderado. | Muy elevado antes de llegar al producto o a la ayuda. |

**Conclusión:** Wikipedia es más fácil de usar sin ratón porque tiene un enlace de salto funcional, un orden de tabulación más corto y menos ventanas que interrumpan. Una tienda compleja puede ser accesible, pero exige más pulsaciones y más paciencia para llegar a la página de contacto o ayuda.
