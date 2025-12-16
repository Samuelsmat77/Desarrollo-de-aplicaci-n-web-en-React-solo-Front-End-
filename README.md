# Mapa de Capacidades - Aplicación Web

**Alumno:** Eric Samuel Martínez Tamayo

**Empresa:** Urban Retail

## Descripción

Aplicación en Next.js que muestra un mapa de capacidades y un dashboard para visualizar gráficamente los proyectos realizados por mes y los bids que realiza el equipo de trabajo. Contiene una vista principal con el mapa de capacidades y un dashboard con gráficos.

## Contenido
- `pages/` - Páginas Next.js
- `src/components/` - Componentes React

## Ejecutar localmente

1. Instalar dependencias:

```bash
npm install
```

2. Ejecutar en modo desarrollo:

```bash
npm run dev
```

Abrir `http://localhost:3000`.

## Opcionales (puntos extra)
- Integrar login con Google usando NextAuth.js.
- Desplegar en Vercel.

## Login con Google (NextAuth)

1. Crea credenciales OAuth 2.0 en Google Cloud Console (tipo Web application).
2. Añade `http://localhost:3000/api/auth/callback/google` como URI de redirección.
3. Copia `GOOGLE_CLIENT_ID` y `GOOGLE_CLIENT_SECRET` en un archivo `.env.local` (usa `.env.local.example` como guía).
4. Genera un `NEXTAUTH_SECRET` (por ejemplo `openssl rand -hex 32`) y añádelo también.
5. Instala dependencias y arranca la app:

```bash
npm install
npm run dev
```

6. Accede a `http://localhost:3000` y usa el botón "Iniciar sesión con Google".

## Despliegue en Vercel (opcional)

1. Crea un repositorio en GitHub y sube este proyecto.
2. Conecta el repositorio en Vercel y crea el despliegue.
3. En las Environment Variables de Vercel, añade `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `NEXTAUTH_SECRET` y `NEXTAUTH_URL` (ej. `https://tu-app.vercel.app`).
4. Tras el despliegue, pega el enlace aquí:

Enlace desplegado: 

## Información añadida

He agregado tu información (Alumno y Empresa) en esta sección.

### Mapa de capacidades

Por favor pega aquí la lista o sube el archivo con el mapa de capacidades que quieres mostrar en la app (por ejemplo un JSON o CSV). Yo lo integraré en `pages/index.js` y `pages/dashboard.js`.

### Subida a GitHub

El enlace que enviaste apunta a crear un issue. Para que yo suba el repositorio necesito una de estas dos opciones:

- El URL del repositorio vacío en formato HTTPS (ej.: `https://github.com/usuario/nombre-repo.git`).
- Un token personal (PAT) con permisos `repo` para poder crear y empujar al repositorio (si eliges esto, pégalo aquí de forma segura — ten en cuenta que compartir tokens tiene riesgos). Si prefieres no compartirlo, te doy los comandos para subirlo tú mismo.

Indica cómo quieres proceder.

