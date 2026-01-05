# Configuración de Google Sheets para Productos

## Pasos para configurar tu hoja de cálculo

### 1. Crear la hoja de Google Sheets
Ve a [Google Sheets](https://sheets.google.com) y crea una nueva hoja llamada "Productos CurioGT"

### 2. Configurar las columnas
Usa exactamente estas columnas en la primera fila (fila de encabezados):

| id | name | description | price | image | stock |
|----|------|-------------|-------|-------|-------|
| 1 | Poncho Shark Surf | Poncho de microfibra para niños... | Q125 | /shark-poncho.jpg | 10 |
| 2 | Peluche Stitch Edition | El experimento 626 llegó... | Q145 | /stitch-plush.jpg | 5 |

### 3. Explicación de columnas

- **id**: Número único del producto (1, 2, 3...)
- **name**: Nombre del producto
- **description**: Descripción corta
- **price**: Precio con formato "Q125" (incluir la Q)
- **image**: Ruta de la imagen (ver sección de imágenes)
- **stock**: Cantidad disponible (0 = Agotado)

### 4. Publicar la hoja como CSV

1. En Google Sheets: **Archivo** → **Compartir** → **Publicar en la web**
2. Selecciona la hoja con los productos
3. En el dropdown de formato, selecciona **Valores separados por comas (.csv)**
4. Haz clic en **Publicar**
5. Copia la URL generada

### 5. Configurar la URL en el proyecto

Crea un archivo `.env.local` en la raíz del proyecto con:

```
GOOGLE_SHEETS_URL=https://docs.google.com/spreadsheets/d/TU_ID_DE_HOJA/pub?output=csv
```

### 6. Sobre las imágenes

Las imágenes deben estar en la carpeta `public/` del proyecto. Usa rutas relativas como:
- `/shark-poncho.jpg` (para imágenes en public/)
- `/images/mi-producto.jpg` (para imágenes en public/images/)

Para agregar nuevas imágenes:
1. Sube la imagen a `public/` o `public/images/`
2. Haz commit y push a GitHub
3. Vercel re-desplegará automáticamente

---

## Ejemplo completo de datos

```csv
id,name,description,price,image,stock
1,Poncho Shark Surf,Poncho de microfibra para niños con diseño de tiburón surfista,Q125,/shark-poncho.jpg,10
2,Peluche Stitch Edition,El experimento 626 llegó para quedarse. Peluche suave de alta calidad,Q145,/stitch-plush.jpg,5
3,Oso de Peluche Love Light,Oso de peluche rosa que brilla con colores suaves,Q185,/glowing-bear.jpg,3
4,TV Retro Phone Stand,Transforma tu celular en una televisión retro,Q95,/retro-tv-stand.jpg,8
5,Hand Sign Car LED,Exprésate en el tráfico con este accesorio LED para auto,Q210,/car-hand-led.jpg,0
6,Burger Lunch Box,La lonchera más divertida con múltiples capas,Q85,/burger-lunchbox.jpg,12
7,Hair Stylist 3-in-1,Seca, peina y da volumen en un solo paso,Q275,/hair-dryer-brush.jpg,2
8,Space Rocket Poncho,Para los pequeños astronautas. Poncho con capucha espacial,Q125,/rocket-poncho.jpg,6
```
