# Observatorio Competitivo Hotelero v2

Incluye los cambios solicitados:

- Dashboard general solo para competencia: Hilton, Wyndham y Sheraton.
- Oro Verde queda separado como marca propia en dashboard individual.
- Dashboard individual para cada marca.
- Panel admin con contraseña simple. Clave inicial: `admin123`.
- Categorías reducidas: Gastronomía, Eventos, Hospedaje y Otros.
- Métricas dinámicas según formato.
- Score de impacto basado en views, likes, comentarios, reposts, compartidos y guardados.
- Ranking de contenidos con mayor impacto, no solo por views.
- Calendario semanal por días de la semana.
- Datos iniciales cargados desde `MAPEO COMPETENCIA-FINAL.xlsx`.
- Preparado para Firebase, pero funciona en LocalStorage mientras `USE_FIREBASE = false`.

## Activar Firebase

1. Crea proyecto en Firebase.
2. Crea app web.
3. Copia el objeto `firebaseConfig`.
4. Pégalo en `firebase.js`.
5. Cambia `USE_FIREBASE = false` a `USE_FIREBASE = true`.
6. Crea Firestore Database.
7. Usa colección `posts`.

## Cambiar contraseña

Abre `admin.js` y cambia:

```js
const ADMIN_PASSWORD='admin123';
```

## Publicar en GitHub Pages

Sube todos los archivos al repo y activa Pages en Settings > Pages.
