# MERIDIAN — powersports landing (demo)

Landing de una marca ficticia de motos, construida para **demostrar el *feel* de movimiento** de [powersports.honda.com](https://powersports.honda.com/) reconstruido desde cero. Es la aplicación práctica del [teardown de su frontend](../honda-teardown).

**🔗 En vivo:** https://maosbike.github.io/meridian-powersports-demo/

## Qué demuestra
- **Smooth-scroll con Lenis** (`lerp 0.1`, igual que el Locomotive Scroll de Honda).
- **Tipografía Figtree** (display hasta ~180px) + **Share Tech Mono** de acento técnico.
- **Tokens de Honda** (rojo `#de1c21`, base `#222`, scrims, radio 4px) — `css/tokens.css`.
- **Reveals al entrar** vía IntersectionObserver (≈ el patrón `is-inview` de Honda).
- **Marquee outline** infinito (texto con `-webkit-text-stroke`).
- **Parallax** en el bloque editorial + **header** que se encoge/oculta al scrollear + **count-up** de cifras.
- Easing de marca `cubic-bezier(.24,.02,.19,1.01)` en todas las transiciones largas.

## Stack
HTML + CSS + JS vanilla. Sin build. Lenis auto-alojado (`js/lenis.min.js`). Fuentes desde Google Fonts.

## Correr local
```bash
python3 -m http.server 8000   # o cualquier static server
# abrir http://localhost:8000
```

## Estructura
```
index.html
css/   tokens.css · keyframes.css · styles.css
js/    main.js · lenis.min.js
assets/ img/ (hero, segmentos, editorial, tiles) · fonts/
```

## Nota
Las fotos provienen del mirror de Honda Powersports y se usan **solo como demo de diseño**. La marca "MERIDIAN" es ficticia. No afiliado a Honda.
