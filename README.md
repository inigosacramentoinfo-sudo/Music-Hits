# ¿Qué año es? — juego de éxitos con Spotify

Web para el iPhone: pulsas el botón, suena en Spotify un éxito al azar del rango de años y origen elegidos, y se muestran el artista y el año (el título, opcional).

## Cómo funciona

- **Los éxitos salen de `songs.js`**, una lista propia con título, artista, año del single original y origen (`es` / `int`). Spotify ya no da la popularidad a las apps nuevas (cambio de febrero 2026) y sus fechas de álbum suelen ser de remasters o recopilatorios, así que la lista garantiza que sean éxitos y que el año sea el correcto.
- Cada canción se busca en Spotify (`/search`) y se reproduce con **Spotify Connect** en la app de Spotify del iPhone. Safari en iOS no puede reproducir Spotify dentro de la página (el Web Playback SDK no funciona en móviles).
- Pulsar el botón otra vez corta la canción y pone otra. No se repiten canciones hasta que se agota la selección ("Reiniciar mazo" lo fuerza).

## Puesta en marcha (una vez)

1. **Publicar la web con HTTPS.** Spotify exige HTTPS en la redirect URI. Lo más fácil:
   - GitHub Pages: sube esta carpeta a un repositorio y activa Pages, o
   - Netlify Drop (<https://app.netlify.com/drop>): arrastra la carpeta.
2. **Crear la app en Spotify:** <https://developer.spotify.com/dashboard> → *Create app*.
   - *Redirect URI*: la URL exacta donde publicaste la web, p. ej. `https://tuusuario.github.io/juego-hits/` (la propia web la muestra en ⚙︎ Configuración).
   - API: marca **Web API**.
   - Copia el **Client ID**. No hace falta el Client Secret.
   - En modo desarrollo solo pueden usarla las cuentas añadidas en *User Management*; la tuya, como dueña, ya entra.
3. En el iPhone, abre la web en **Safari**, pulsa ⚙︎, pega el Client ID, guarda y toca **Conectar con Spotify**.

## Para jugar

1. Abre la **app de Spotify** en el iPhone y pon cualquier canción unos segundos (así aparece como dispositivo).
2. Vuelve a Safari, elige años y origen, y pulsa **Nueva canción**.

Si dice que no encuentra dispositivo, repite el paso 1. Si lo usas con un altavoz, basta con que la app de Spotify esté conectada a él.

## Ampliar la lista

Añade líneas en `songs.js`:

```js
["Título", "Artista", 1999, "es"],
```

Las canciones que no se encuentren en Spotify se recuerdan y se saltan automáticamente.
