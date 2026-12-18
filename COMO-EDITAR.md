# Cómo editar tu página

Todo se hace desde la web de GitHub, sin instalar nada. Después de cada cambio, la página se actualiza sola en 1 o 2 minutos.

## 1. Cambiar nombre, textos, WhatsApp e Instagram

1. En tu repositorio, entrá al archivo **`config.js`**.
2. Tocá el lápiz ✏️ (arriba a la derecha, "Edit this file").
3. Cambiá lo que está **entre comillas**. No borres las comillas, las comas ni los `{ }`.
   - `whatsapp`: tu número con código de país, sin `+`, sin `15` y sin espacios. Argentina: `549` + característica + número. Ej: `"5492611234567"`.
   - `instagram`: solo el usuario, sin `@`. Ej: `"nudonorte"`.
4. Abajo, tocá **Commit changes** (botón verde).

## 2. Subir fotos

1. Entrá a la carpeta **`fotos`** → **Add file → Upload files** → arrastrá las fotos → **Commit changes**.
2. Usá nombres simples, sin espacios ni tildes: `mantel-redondo.jpg`, `cesto-grande.jpg`.
3. Fotos **horizontales o cuadradas**, livianas (menos de 500 KB; desde el celular podés achicarlas con "Compartir → Reducir tamaño" o con squoosh.app).
4. En `config.js`, en el producto que corresponda, poné `foto: "fotos/mantel-redondo.jpg"`.

**Tip de fotos:** luz natural de ventana, fondo liso (mesa de madera, sábana de lino, pared blanca), y alguna con la pieza en uso (mesa puesta, cesto con una manta). Eso vende más que la pieza sola.

## 3. Agregar, quitar o cambiar productos

En `config.js`, cada producto es una línea que empieza con `{` y termina con `},`.
- **Agregar:** copiá una línea entera y pegala debajo. Cambiá los datos.
- **Quitar:** borrá la línea entera.
- **Precio:** número sin puntos (`12500`). Con `0` dice "Consultar precio".
- **Categoría:** los botones de filtro se arman solos con las categorías que escribas.

## 4. Dejar el diseño elegido como página principal

Ahora la dirección principal muestra el selector de diseños. Cuando elijas uno (ej. la muestra 1):
1. Abrí `index.html` → los tres puntitos `…` → **Delete file** → Commit.
2. Abrí `muestra-1.html` → lápiz ✏️ → arriba, en el nombre del archivo, cambiá `muestra-1.html` por `index.html` → Commit.
3. Si querés, borrá las otras dos muestras.

## Si algo se rompe

Si la página queda en blanco, casi siempre falta una comilla o una coma en `config.js`. En GitHub, entrá a `config.js` → **History** y mirá qué cambiaste, o volvé a la versión anterior.
