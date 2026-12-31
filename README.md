# Fondo Abisal

Una página en la que la barra de desplazamiento es el cable de un batiscafo: bajas 11.000 metros y, cuando se acaba la luz del sol, solo ves lo que alumbra tu foco.

**[Bajar ahora: virtuanista.github.io/fondo-abisal](https://virtuanista.github.io/fondo-abisal/)**

![El foco del batiscafo alumbra un rape abisal a 2.400 metros](docs/captura.png)

## Qué se puede hacer

- Bajar de la superficie a 11.000 metros con un profundímetro que marca metros, presión y temperatura aproximadas.
- Mover el foco para descubrir textos y criaturas escondidos en la oscuridad.
- Alumbrar ocho criaturas que huyen, se encienden o se acercan. Cada una queda anotada en el cuaderno de a bordo, que se conserva en tu navegador.
- Viajar desde el cuaderno a la profundidad de cada criatura.
- Tocar fondo, soltar lastre y volver a la superficie en unos segundos.

## Controles

| | Ratón y teclado | Pantalla táctil |
|---|---|---|
| Bajar y subir | Rueda, flechas arriba y abajo, o arrastrar el batiscafo | Deslizar el dedo, o arrastrar el batiscafo |
| Mover el foco | Cursor o teclas W A S D | Tocar o arrastrar |

El sonido está apagado hasta que lo enciendas. Si tu sistema pide menos movimiento, los viajes largos se cambian por un fundido.

## Abrirlo en local

Usa módulos de JavaScript, así que necesita un servidor de archivos. Con Python instalado:

```sh
python -m http.server 8000 --directory docs
```

Y abre `http://localhost:8000`.

## Cómo está hecho

HTML, CSS y JavaScript sin bibliotecas ni compilación, todo en `docs/`. Las criaturas son SVG dibujados a mano; la oscuridad, el foco y las partículas se pintan en dos lienzos; el sonido se genera con WebAudio. La escala no es lineal: los primeros metros pasan despacio, porque ahí es donde más cambia el mar.

La expedición, el barco Marisma y el batiscafo Candil son inventados. Las especies existen, aunque sus profundidades y reacciones están simplificadas.

## Licencia

Código y dibujos con licencia [MIT](LICENSE). Las tipografías Big Shoulders Stencil, B612 y B612 Mono usan la SIL Open Font License, incluida en `docs/fuentes/`.

Hecho por [Pepe Alvar](https://github.com/virtuanista).
