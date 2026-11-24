# Acuarela Studio

Web App / PWA personal diseñada para **principiantes totales en acuarela**. Te permite cargar los pigmentos reales de tu caja (**Winsor & Newton Cotman/Professional** y **Daler-Rowney Aquafine**), calcular mezclas físicamente realistas (modelo Kubelka-Munk + CIELAB ΔE2000), extraer recetas desde cualquier foto con cuentagotas y lupa táctil, dominar las consistencias de agua y seguir un Campus paso a paso.

---

## Funcionalidades principales

- **Mi Paleta (`/paleta`)**: Importación en 1 clic de sets completos (*Cotman 12/24*, *Aquafine 12/24*), catálogo con 60 pigmentos reales, carga de colores manuales y **Switch de Paleta Limitada** (ej. *Tríada de 3 colores*) sin borrar tu inventario.
- **Mezclador & Color (`/mezclador`)**:
  - **Mezclar Color**: Calcula hasta 3 recetas reales con consistencia de agua recomendada (*Té, Café, Leche, Crema, Mantequilla*) y tira de 5 diluciones.
  - **Cuentagotas sobre Fotos**: Sube fotos de tu cámara o galería (redimensionadas automáticamente en cliente para fluidez móvil) con lupa circular flotante.
  - **Carta de Mezclas NxN**: Matriz automática de todos tus pigmentos activos.
  - **Mi Recetario**: Guarda fórmulas con notas personales.
- **Taller de Agua y Paleta Física (`/agua-y-paleta`)**: Guía visual de las 5 consistencias, matriz interactiva de humedad del papel × carga del pincel, mapa de paleta física, checklist *"¿Debo limpiar mi paleta?"* y Clínica de Errores.
- **Campus Híbrido (`/campus`)**: Ruta guiada (Nivel 0 → 3) y Biblioteca Libre con 14 lecciones prácticas + 12 referencias SVG con recetas adaptadas en vivo a tus pigmentos activos.

---

## 1. Correr en local

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

> Si todavía no configuraste Supabase en `.env.local`, la app funciona igualmente en **modo respaldo local (`localStorage`)** sin errores.

---

## 2. Configurar Supabase (Sincronización PC ↔ Celular sin login)

1. Crea un proyecto gratuito en [Supabase](https://supabase.com/).
2. En **SQL Editor → New Query**, pega y ejecuta el contenido completo de [`supabase/schema.sql`](supabase/schema.sql).
3. Ve a **Project Settings → API** y copia a tu `.env.local` (y luego a Vercel):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY` *(solo se usa en el servidor)*
   - `STUDIO_PROFILE_KEY=default-artist` *(puedes cambiarlo por tu nombre si deseas aislar otro perfil)*

---

## 3. Clave de Gemini API (opcional para búsqueda semántica)

1. Obtén una API key gratuita en [Google AI Studio](https://aistudio.google.com/).
2. Agrégala a `.env.local` como:
   ```env
   GEMINI_API_KEY=tu_clave_aqui
   ```
3. Si no configuras `GEMINI_API_KEY`, el buscador del catálogo usa automáticamente búsqueda fuzzy local instantánea.

---

## 4. Despliegue en Vercel

1. Sube este repositorio a GitHub.
2. En [Vercel](https://vercel.com/), selecciona **Add New → Project** e importa el repositorio.
3. En **Environment Variables**, carga:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `GEMINI_API_KEY` *(opcional)*
   - `STUDIO_PROFILE_KEY=default-artist`
4. Haz clic en **Deploy**.

---

## 5. Instalar como PWA en el celular

- **Android (Chrome)**: Abre la URL de Vercel → menú `⋮` → **Instalar aplicación** / **Agregar a pantalla de inicio**.
- **iPhone / iPad (Safari)**: Abre la URL → botón **Compartir** → **Agregar a inicio**.

---

## Comandos de verificación

```bash
npx vitest run
npm run lint
npm run build
```
