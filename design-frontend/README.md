# Design Frontend

Rol y Objetivo:

Crea una aplicación web moderna y responsiva (Frontend únicamente) usando React, Vite, Tailwind CSS y Lucide Icons. NO crees base de datos, ni funciones serverless, ni lógica de backend en Supabase, ya que todo el backend ya está desplegado en Render. 

https://fast-api-3-0.onrender.com/

Regla Crítica — Respeto Estricto de mi Archivo:

• Te adjunto un archivo de referencia [O PEGA AQUÍ EL CONTENIDO DE TU ARCHIVO].

• DEBES respetar al 100% la estructura, nombres de variables, propiedades JSON, tipos de datos y rutas definidas en ese archivo.

• NO renombres campos (por ejemplo, si dice user_id no lo cambies a userId, ni traduzcas claves al inglés/español).

• NO inventes ni modifiques endpoints, parámetros ni formatos de respuesta que ya estén definidos en el archivo. Adapta el diseño de la interfaz exactamente a los datos que el archivo provee o espera.

Conexión con el Backend (Render) y CORS:

• Centraliza todas las llamadas HTTP en un archivo src/services/api.ts (o .js) usando la variable de entorno VITE_API_URL (por defecto https://[TU-APP].onrender.com).

• Configura todas las peticiones (fetch o axios) para operar con CORS:

    • Envía las cabeceras 'Content-Type': 'application/json' y 'Accept': 'application/json'.

    • Incluye credentials: 'include' (o withCredentials: true) por si se usan cookies, y soporte para cabecera Authorization: Bearer <token> desde localStorage.

    • Maneja estados de carga (loading skeletons o spinners) preparados para el cold start (arranque en frío) de los servidores gratuitos de Render.

    • Muestra alertas claras (toasts) si ocurre un fallo de red o bloqueo por CORS.

Descripción de la Interfaz:

solo es el fronter. / quiero q agas 4 apartados uno accion el otro terror y el otro ciencia ficion y ojo respeta del zip q te mande vale

• Diseño limpio, moderno, intuitivo y adaptado a móviles y escritorio.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://design-frontend.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/62adabe6-0680-4632-b806-ac9c629e5ced).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
