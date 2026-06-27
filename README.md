# Marquesitas Doña Queta — sitio web

Sitio estático en HTML, CSS y JavaScript puro, sin frameworks ni proceso de build. Listo para GitHub Pages.

## Estructura

```
marquesitas-site/
├── index.html              Página de inicio
├── pages/
│   ├── historia.html       Historia de la marquesita y de Arely Sánchez
│   ├── menu.html            Menú con precios y armado de ingredientes
│   ├── ubicaciones.html     Mapa y horarios de los tres puntos de venta
│   └── contacto.html        Redes sociales y preguntas frecuentes
├── css/
│   ├── main.css             Sistema de diseño global (tokens, header, footer)
│   ├── home.css
│   ├── historia.css
│   ├── menu.css
│   ├── ubicaciones.css
│   └── contacto.css
├── js/
│   ├── main.js               Menú móvil, animaciones de scroll, navegación activa
│   └── contacto.js           Acordeón de preguntas frecuentes
└── images/
    ├── logo.png
    └── marquesita-hero.svg   Ilustración del corte de marquesita enrollada
```

## Cómo publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub, por ejemplo `marquesitas-donaqueta`.
2. Sube el contenido completo de esta carpeta a la raíz del repositorio (no dentro de una subcarpeta).
3. Ve a **Settings > Pages** dentro del repositorio.
4. En **Source**, selecciona la rama `main` y la carpeta `/ (root)`.
5. Guarda. GitHub te dará una URL del tipo `https://tuusuario.github.io/marquesitas-donaqueta/`.
6. Espera uno o dos minutos a que se publique.

## Conectar tu dominio .com más adelante

Cuando tengas el dominio:

1. En **Settings > Pages**, en el campo **Custom domain**, escribe tu dominio, por ejemplo `marquesitasdonaqueta.com`.
2. En tu proveedor de DNS, crea un registro `A` apuntando a las IPs de GitHub Pages:
   ```
   185.199.108.153
   185.199.109.153
   185.199.110.153
   185.199.111.153
   ```
3. Si quieres usar `www.tudominio.com`, agrega también un registro `CNAME` apuntando a `tuusuario.github.io`.
4. Activa **Enforce HTTPS** en la configuración de Pages una vez que el DNS propague (puede tardar hasta 24 horas).

## Pendientes antes de publicar

- Reemplazar el dominio placeholder `https://marquesitasdonaqueta.com` por tu dominio real en todas las etiquetas `og:url`, `canonical`, `og:image`, `twitter:image` y en los bloques Schema (`url`, `@id`, `image`, `logo`). Es una búsqueda y reemplazo directo del dominio.
- Las fuentes (Caveat, Fjalla One, Inter, Space Mono) se cargan desde Google Fonts vía `<link>` en cada página. Esto requiere conexión a internet del visitante; no necesita configuración adicional en GitHub Pages.

## Canales de contacto (ya integrados)

- WhatsApp de pedidos: 622 171 9435 (enlace `https://wa.me/526221719435` con mensaje predefinido). Presente como tarjeta destacada en Contacto y como CTA en la cinta del Menú.
- Facebook: https://www.facebook.com/MarquesitasDonaQueta
- Instagram: https://www.instagram.com/marquesitasdonaqueta
- El teléfono y las redes están reflejados en el Schema.org (`telephone`, `sameAs`).

## SEO y metadatos incluidos

- Open Graph y Twitter Card completos en las cinco páginas, con `og-image.png` (1200x630) ya generada en `images/`.
- Datos estructurados Schema.org `FoodEstablishment` en `index.html` y `pages/ubicaciones.html`, con dirección, coordenadas reales, horarios de los tres puntos de venta, métodos de pago y `parentOrganization` apuntando a Grupo ASANSOL.
- `<link rel="canonical">` en cada página.
- `theme-color` con el rosa de marca para la barra del navegador móvil.

## Coordenadas de Google Maps (verificadas)

- Matriz / punto de reputación (Periférico 69, Colinas de Guaymas): `27.9089251, -110.922096`
- Tianguis de Guaymas Norte: `27.9482656, -110.9273734`

Ambos puntos usan iframes embebidos por coordenadas en `pages/ubicaciones.html`.

## Estructura de precios del menú (vigente)

- Marquesita base: $50 MXN, que ya incluye un ingrediente de la lista a elegir.
- Cada ingrediente adicional: $10 MXN.
- Queso de bola: $20 MXN siempre, ya sea como ingrediente principal o adicional.
- Métodos de pago: efectivo y transferencia SPEI.
- Ejemplos: Nutella = $50 · Nutella y nuez = $60 · Nutella y queso bola = $70.

## Optimización móvil

- Sin overflow horizontal verificado a 320, 375 y 414 px de ancho.
- Soporte de `safe-area-inset` para móviles con notch.
- No se usan unidades `100vh` (se evita el bug de las barras de navegador móvil); el sitio fluye con altura natural de contenido.

## Notas de diseño

- Color de marca `#FF9FCA` usado como acento (botones, líneas, detalles), no como fondo dominante, para mantener buen contraste de lectura.
- Tipografía: Caveat para titulares narrativos, Fjalla One para anclas de marca y subtítulos, Inter para texto de cuerpo, Space Mono para precios y datos tipo ticket.
- El menú (`pages/menu.html`) refleja la estructura de precios vigente: $50 MXN con un ingrediente, $10 por ingrediente extra, $20 por queso de bola adicional.

## Favicon e íconos

El sitio incluye un set completo de íconos derivados de la marquesita sobre el rosa de marca:
- `favicon.ico` (raíz) — multi-resolución 16/32/48 px para navegadores y marcadores.
- `images/favicon.svg` — versión vectorial escalable para navegadores modernos.
- `images/favicon-16x16.png` y `images/favicon-32x32.png` — pestañas del navegador.
- `images/apple-touch-icon.png` (180 px) — pantalla de inicio en iOS.
- `images/icon-192.png` e `images/icon-512.png` — Android y PWA.
- `site.webmanifest` (raíz) — nombre, colores e íconos para guardar el sitio en pantalla de inicio.

Las rutas de `favicon.ico` y `site.webmanifest` son absolutas (`/favicon.ico`, `/site.webmanifest`), por lo que funcionarán correctamente una vez publicado en la raíz del dominio.

