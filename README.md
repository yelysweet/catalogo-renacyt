# Catálogo de Investigadores RENACYT · FINESI UNA Puno

Libro digital interactivo con los egresados y estudiantes de la Facultad de Ingeniería
Estadística e Informática que obtuvieron su registro RENACYT durante el pregrado.

**Tecnologías:** React 19 · TypeScript · Vite 6 · Framer Motion · CSS 3D · Container Queries · Web Audio

### Qué hace
- Las hojas giran en 3D: se arrastran con el mouse o el dedo, con clic o con las flechas ← →.
- Sonido de papel generado con Web Audio (se puede silenciar).
- Cada investigador tiene una doble página con su **huella de datos**: un diagrama de dispersión
  generativo y único (conglomerados, red de vecinos y recta de regresión) calculado a partir de su código RENACYT.
- Índice y mapa de niveles clicables; enlace directo a cada persona (por ejemplo `.../#hancco`).
- En celular se muestra una página a la vez y se pasa deslizando.

---

## 1. Requisitos

| Herramienta | Versión | Descarga |
|---|---|---|
| Node.js | 20 LTS o superior (incluye npm) | https://nodejs.org |
| Visual Studio Code | cualquiera reciente | https://code.visualstudio.com |
| Git (opcional, para publicar) | cualquiera | https://git-scm.com |

Para comprobar que Node está instalado, abre una terminal y escribe:

```bash
node -v
npm -v
```

## 2. Abrir y ejecutar en Visual Studio Code

1. Descomprime el zip.
2. En VS Code: **Archivo → Abrir carpeta…** y elige la carpeta `catalogo-renacyt`.
3. Abre la terminal integrada (**Ctrl + ñ** o **Terminal → Nueva terminal**).
4. Instala las dependencias (solo la primera vez, necesita internet):

   ```bash
   npm install
   ```

5. Inicia el servidor de desarrollo:

   ```bash
   npm run dev
   ```

6. Abre en el navegador la dirección que aparece, normalmente **http://localhost:5173**.
   Cada vez que guardes un cambio, la página se actualiza sola.

## 3. Poner la insignia de la facultad

La insignia ya está incluida en **`public/logo.png`** (sin fondo). Aparece en la portada, la contraportada y
la barra superior. Para cambiarla, reemplaza ese archivo por otro PNG con fondo transparente.

Para usar los colores de la insignia, cambia `--brand` y `--brand-2` al inicio de `src/styles.css`.

## 4. Editar los datos

Todo el contenido está en **`src/data/investigadores.ts`**. Cada investigador es una línea como esta:

```ts
{ id: 'tito', apellidos: 'Tito Melo', nombres: 'Emanol Jesús', nivel: 'VII', codigo: 'P0420481',
  estado: 'Egresado', area: 'Ciencia de datos', tema: 'Título de su investigación',
  asesor: 'Dr. Nombre Apellido', foto: 'tito.jpg', orcid: 'https://orcid.org/...' },
```

- `id`, `apellidos`, `nombres`, `nivel`, `codigo` son obligatorios.
- `estado`, `area`, `tema`, `asesor`, `foto`, `orcid`, `scholar` y `linkedin` son opcionales:
  si no los pones, simplemente no se muestran.
- El enlace a **CTI Vitae** se genera solo a partir del código RENACYT.

### Fotos

Copia las fotos en **`src/assets/fotos/`** (PNG, JPG o WEBP). El nombre del archivo debe tener
los apellidos y nombres de la persona, en cualquier orden y formato, por ejemplo
`HANCCO QUISPE JUAN KENYHY.png` o `Juan Kenyhy Hancco Quispe.jpg`. Se asignan solas a cada investigador;
no importan mayúsculas, tildes ni espacios. Si alguien no tiene foto, se muestran sus iniciales.

## 5. Estructura del proyecto

```
catalogo-renacyt/
├─ public/
│  ├─ logo.png            ← insignia de la facultad
│  └─ fotos/              ← fotos de los investigadores
├─ src/
│  ├─ assets/fotos/            ← FOTOS (pon aquí los .png)
│  ├─ data/investigadores.ts   ← DATOS (edita aquí)
│  ├─ pages/Paginas.tsx        ← contenido de cada página del libro
│  ├─ components/
│  │  ├─ Book.tsx              libro con hojas 3D (computadora)
│  │  ├─ BookMobile.tsx        una página a la vez (celular)
│  │  ├─ HuellaDatos.tsx       arte generativo de cada investigador
│  │  └─ Logo.tsx
│  ├─ lib/                     sonido, números aleatorios con semilla, tamaño de pantalla
│  ├─ App.tsx                  barra, controles, teclado y enlaces
│  └─ styles.css               colores, tipografías y diseño de las páginas
├─ index.html
└─ package.json
```

Los colores de cada nivel están en `COLOR_NIVEL`, dentro de `src/data/investigadores.ts`.

## 6. Generar la versión final

```bash
npm run build
```

Se crea la carpeta **`dist/`** con la página lista para publicar. Para revisarla antes de subirla:

```bash
npm run preview
```

## 7. Publicar en internet (gratis)

**Opción A · Netlify (la más fácil)**
1. Ejecuta `npm run build`.
2. Entra a https://app.netlify.com/drop y arrastra la carpeta `dist`.
3. Obtienes un link público al instante; luego puedes cambiarle el nombre.

**Opción B · Vercel**
1. Sube el proyecto a un repositorio de GitHub.
2. En https://vercel.com elige *Add New → Project*, importa el repositorio y presiona *Deploy*
   (detecta Vite automáticamente).

**Opción C · GitHub Pages**
1. Ejecuta `npm run build`.
2. Sube el contenido de `dist/` a la rama `gh-pages` de tu repositorio, o usa una GitHub Action de Vite.

**Opción D · Servidor de la universidad**
Entrega la carpeta `dist/` al área de sistemas: son archivos estáticos que funcionan en cualquier servidor web.

## 8. Extensiones recomendadas para VS Code

- **ES7+ React/Redux/React-Native snippets**
- **Prettier – Code formatter**
- **ESLint**

---

Fuente de los datos iniciales: página “Estudiantes RENACYT” del portal de la FINESI
(https://portal.finesi.edu.pe/estudiantes-renacyt/). Verifica cada perfil en CTI Vitae antes de publicar.
