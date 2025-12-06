## QuickBooks Connection Success Page

Landing estática para mostrar al finalizar el flujo OAuth de QuickBooks Online, lista para servir en `https://qbo.headquarters.co`.

### Estructura
- `index.html`: markup semántico con placeholders `{{company_name}}` y `{{environment}}`.
- `styles.css`: estilos responsivos, inspirados en QuickBooks + Headquarters.
- `app.js`: JS mínimo para ocultar el badge de entorno si no aplica y manejar el cierre de la ventana.

### Uso local
1. Abre `index.html` en tu navegador (no requiere build ni dependencias).

### Deploy estático
- Cualquier servidor de archivos estáticos funciona. Ejemplo Nginx:
  ```nginx
  location /qbo/connect/success {
    alias /var/www/qbo-success/; # ruta donde están index.html, styles.css, app.js
    index index.html;
  }
  ```
- Coloca los tres archivos en el directorio servido (`/var/www/qbo-success/` en el ejemplo).

### Notas de QA / layout
- Fondo claro, card centrada con sombra suave, acento teal/verde (Headquarters) y detalles azules/QuickBooks.
- Badge superior “Connected to QuickBooks Online”, ícono de check grande, título de éxito y línea con `{{company_name}}`.
- Sección “What happens next?” con 4 bullets cortos y botón primario “Close this window”.
- Footer con logo HQ, enlaces “Talk to an expert / Partnerships / Careers” e íconos de LinkedIn e Instagram.
- `{{environment}}` aparece como pill discreto en el header de la card; se oculta automáticamente si queda vacío.
