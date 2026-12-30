# Nuestro Club ֏ — Puntos y Recompensas para Parejas

Aplicación web estática (HTML, CSS y JavaScript puro) pensada para publicarse gratis en **GitHub Pages** y abrirse cómodamente desde celular o computador.

## ✨ Qué incluye

- **Tienda completa (33 opciones):**
  - **15 Experiencias (él)** (`֏10` a `֏150`)
  - **8 Servicios especiales (él)** con descripción completa, pasos (*¿Cómo funciona?*), condiciones y horarios
  - **4 Premios de ella** (con precio por definir hasta acordarlo en pareja)
  - **6 Pases y Comodines interactivos:** Free Pass (excluye cata de vinos y clases de baile), Reverse Card (`+֏10`), Golden Ticket, Mystery Box interactiva (`֏15–֏30` con 1 cambio permitido), Tú decides y Team Pass (reparto de puntos entre ambos).
- **Sección "Puntos y Retos":** explica qué es un `֏`, su escala de valor, las **12 formas de ganar puntos** con el criterio exacto para considerarlas ganadas y las **7 penalizaciones** dentro del juego.
- **Reglas generales** y guía rápida de los pases.
- **Billetera doble e historial:** nombres y emojis editables, registro rápido de puntos (individual o para ambos automáticamente), vales pendientes/disfrutados/cancelados con reembolso automático y respaldo JSON (`Exportar` / `Importar`).

## 🚀 Cómo publicarla en GitHub Pages (gratis)

### Opción fácil (desde el navegador, sin comandos)
1. Crea una cuenta o inicia sesión en [github.com](https://github.com).
2. Haz clic en **New repository** (Nuevo repositorio), ponle un nombre como `puntos-pareja`, déjalo en **Public** y créalo.
3. En el repositorio nuevo, haz clic en **Add file → Upload files**.
4. Arrastra todos los archivos de esta carpeta:
   - `index.html`
   - `styles.css`
   - `data.js`
   - `app.js`
   - `favicon.svg`
   - `.nojekyll`
   - `README.md`
5. Haz clic en **Commit changes**.
6. Ve a **Settings → Pages**.
7. En **Build and deployment → Source**, elige **Deploy from a branch**.
8. En **Branch**, selecciona `main` y carpeta `/ (root)`, luego haz clic en **Save**.
9. Espera ~1–2 minutos y recarga: arriba aparecerá el enlace listo para compartir con tu pareja (ej: `https://tu-usuario.github.io/puntos-pareja/`).

### Opción con Git (terminal)
```bash
git init
git add .
git commit -m "Primera versión de Nuestro Club"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/puntos-pareja.git
git push -u origin main
```
Luego activa **Settings → Pages → Branch: `main` / `(root)`**.

## ✏️ Cómo editar precios, premios o reglas

Todo el catálogo, los textos de *¿Qué es un ֏?*, las actividades para ganar puntos, penalizaciones y reglas están centralizados en **`data.js`**.  
Solo edita ese archivo, sube los cambios a GitHub y en menos de un minuto se actualiza la app.

## 💾 Nota sobre datos y sincronización

Como GitHub Pages es hosting estático, los puntos e historial se guardan en el navegador (`localStorage`) de cada dispositivo.  
Para mantener sincronizados dos celulares, usen el botón de **⚙️ Ajustes → Exportar respaldo** e **Importar respaldo**.  
Si más adelante quieren sincronización automática en tiempo real entre ambos celulares, se puede conectar fácilmente a Supabase o Firebase gratis.
