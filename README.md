# Random Arsenal — web oficial

Sitio estático en HTML, CSS y JavaScript. No requiere npm, backend ni base de datos.

## Probar en tu PC
Descomprime el ZIP completo y abre `index.html`. También puedes abrir la carpeta en VS Code y usar Live Server. Las descargas estarán pendientes hasta que publiques el ejecutable. No se incluyen binarios del juego en este ZIP de la web.

## GitHub Pages + Releases (recomendado)
1. Crea un repositorio público `random-arsenal` en https://github.com/new. No subas el proyecto fuente de Godot ni contraseñas.
2. Sube el contenido de esta carpeta a la raíz del repositorio (index.html, style.css, app.js, config.js, assets y README.md; .nojekyll es opcional para esta web). Haz commit en `main`.
3. Settings > Pages > Build and deployment > Source: Deploy from a branch > main > /(root) > Save. Abre el enlace que GitHub muestra cuando finalice el despliegue.
4. Exporta el juego desde Godot para Windows. Comprime el EXE, PCK si separado, LEEME y los demás archivos generados. Nombra el paquete `RandomArsenal_v1.2.2.zip`.
5. En el repositorio, Releases > Draft a new release. Crea el tag exacto `v1.2.2`, escribe un título y notas y adjunta el ZIP de Windows. Publica el lanzamiento.
6. Vuelve a cargar la web. El sitio detecta el repositorio desde la URL github.io y consulta las versiones públicas mediante la API de GitHub. El botón se habilita si encuentra el ZIP con el nombre esperado. Prueba la descarga desde una ventana privada.

Versiones previstas: v1.2.2, v1.2.1, v1.2, v1.1 y v1.0. Publica únicamente los ejecutables completos que conserves y hayas probado. Usa el mismo patrón de nombre, por ejemplo `RandomArsenal_v1.1.zip`. No subas los ZIP de parches de scripts como ejecutables. Los archivos Source code de GitHub son la web, no el juego.

## Enlaces manuales o Cloudflare
En `config.js`, escribe `repository: "usuario/random-arsenal"` si usas otro dominio. Puedes además pegar en `downloads` los enlaces HTTPS exactos de los ZIP publicados (clic derecho sobre el archivo del lanzamiento > copiar dirección). Los enlaces manuales tienen prioridad y funcionan aunque la API esté limitada. No publiques enlaces de ejemplo ni secretos.

En Cloudflare Pages, puedes subir los archivos estáticos por Direct Upload o conectar un repositorio Git. La documentación actual también ofrece Workers Static Assets. Mantén los ZIP del juego en GitHub Releases. El sitio no necesita comando de build; la carpeta de salida es la raíz con index.html. Consulta https://developers.cloudflare.com/pages/get-started/direct-upload/.

## Publicar una versión nueva
1. Exporta y prueba el nuevo juego; crea un ZIP con un nombre único.
2. Publica un nuevo Release con un tag exacto, p. ej. v1.3.
3. Añade una entrada al principio de `versions` en `app.js` y actualiza el título y descripción destacados en `index.html` (incluido el mensaje de estado de la versión en app.js). Actualiza el catálogo y cifras si cambian.
4. Haz commit y comprueba la web y descarga. Conserva las versiones anteriores.

## Notas
- El sitio es de distribución, no un servidor multijugador. LAN y Radmin VPN permanecen igual.
- No compartas públicamente la contraseña de la red VPN.
- El catálogo refleja la versión 1.2.2; los datos de daño son los valores base de las tablas de código, no una medición de cada ataque en juego.
