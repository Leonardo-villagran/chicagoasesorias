# Página Web Legal — Chicago y Macfarlane Asesorías (chymc.cl)

Este proyecto es el sitio web corporativo de **Chicago y Macfarlane Asesorías** (`chymc.cl`), construido con React, Vite, Bootstrap 5, Framer Motion y Lucide Icons.

## Tecnologías Utilizadas

- **React 18** + **Vite**
- **pnpm** para gestión de paquetes
- **Bootstrap 5** + CSS personalizado (paleta ejecutiva navy & dorado)
- **Framer Motion** y **Lucide React**
- **Docker + Nginx** para despliegue en servidor

## Desarrollo Local (pnpm)

1. Instala dependencias:
   ```bash
   pnpm install
   ```
2. Inicia el servidor de desarrollo:
   ```bash
   pnpm dev
   ```
3. Verifica lint y build de producción:
   ```bash
   pnpm lint
   pnpm build
   ```

## Despliegue en Servidor con Docker Compose

El servicio expone la aplicación en el puerto **3023** por defecto (configurable mediante la variable `PORT`):

```bash
docker compose up -d --build
```

Luego accede en `http://localhost:3023` (o `http://<ip-del-servidor>:3023`).

Para detener el servicio:

```bash
docker compose down
```

## Despliegue en GitHub Pages

Si deseas publicar bajo un subdirectorio como `/chicagoasesorias/`:

```bash
VITE_BASE_PATH=/chicagoasesorias/ pnpm build
pnpm deploy
```
