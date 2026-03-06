# Actividad 6 – Contenido para el Reporte PDF

Usa este texto y el diagrama como base para tu reporte. Puedes copiarlo a Word o Google Docs y añadir las capturas de pantalla donde se indica.

---

## 1. Diagrama de arquitectura

**Descripción para dibujar el diagrama (puertos, redes, tecnologías):**

- **Cliente (navegador):** ejecuta la aplicación frontend (Next.js) en `http://localhost:3000`.
- **Servidor propio (Backend):** aplicación Express en `http://localhost:4000`, expone el endpoint `GET /api/players`.
- **API de terceros:** TheSportsDB en `https://www.thesportsdb.com`, endpoint `lookup_all_players.php`.

**Flujo:**  
Cliente (puerto 3000) → pide datos → Backend (puerto 4000) → Backend pide datos → TheSportsDB (HTTPS).  
La respuesta vuelve: TheSportsDB → Backend → Cliente.

**Diagrama en texto (puedes redibujarlo en draw.io, PowerPoint, etc.):**

```
[Usuario]
    |
    v
[NAVEGADOR]  localhost:3000  (Next.js - React)
    |
    |  GET /api/players (fetch)
    v
[BACKEND]  localhost:4000  (Node.js - Express)
    |  Rutas → Controladores → Servicios
    |
    |  GET lookup_all_players.php (fetch)
    v
[API TERCEROS]  thesportsdb.com  (TheSportsDB - JSON)
```

**Tecnologías por capa:**

| Capa        | Tecnología        | Puerto / URL                    |
|-------------|-------------------|----------------------------------|
| Frontend    | Next.js, React     | 3000 (localhost)                 |
| Backend     | Node.js, Express   | 4000 (localhost)                 |
| API externa | TheSportsDB (REST) | HTTPS (thesportsdb.com)          |

---

## 2. Justificación de la arquitectura SOA y separación de responsabilidades

**Arquitectura orientada a servicios (SOA):**  
La API de terceros (TheSportsDB) actúa como un servicio externo. Nuestro backend es otro servicio que la consume y expone una API propia al cliente. Así, el frontend no depende directamente de la API externa ni de su URL ni de sus cambios.

**Separación de responsabilidades:**

- **Frontend (Repositorio del cliente):** Solo se encarga de la interfaz de usuario, los estados (cargando, éxito, error) y de llamar a nuestro backend. No conoce la API de TheSportsDB.
- **Backend:** Recibe las peticiones del cliente, aplica la lógica de negocio (qué endpoint llamar, qué equipo, etc.) y se comunica con la API externa. Centraliza configuración (URLs, IDs) en variables de entorno.
- **API de terceros:** Fuente de datos; nosotros solo la consumimos.

Con esta separación, si la API externa cambia de URL o de formato, solo se modifica el backend; el frontend no se toca. Cada componente tiene una responsabilidad clara.

---

## 3. Detalle de la implementación realizada

**Frontend (Repo 1 – fc-barcelona-front):**

- **Tecnologías:** Next.js 16, React, TypeScript, Tailwind CSS.
- **Capa de servicios:** El archivo `src/services/api.service.ts` realiza `fetch` a la URL del backend (configurada en `.env.local` como `NEXT_PUBLIC_API_URL`). Usa `async/await` para peticiones asíncronas.
- **Estados de UI:** En `page.tsx` se manejan tres estados: `loading` (muestra "Cargando jugadores..."), éxito (muestra tarjetas con jugadores) y `error` (muestra mensaje en rojo sin que la aplicación se rompa).
- **Datos mostrados:** Por cada jugador se muestra foto (o placeholder), nombre, posición, nacionalidad y fecha de nacimiento.

**Backend (Repo 2 – fc-barcelona-back):**

- **Tecnologías:** Node.js, Express, TypeScript.
- **Estructura:** Rutas (`/api/players`) → Controladores (reciben request y envían response) → Servicios (lógica de negocio y llamada a TheSportsDB).
- **Configuración:** En `config/constants.ts` se leen variables de entorno: `PORT`, `SPORTSDB_BASE_URL`, `BARCELONA_TEAM_ID`.
- **CORS:** Se usa el middleware `cors()` para permitir que el frontend en otro puerto (3000) pueda hacer peticiones al backend (4000) sin ser bloqueado por el navegador.
- **API externa:** El servicio `sportsdb.service.ts` hace `fetch` a TheSportsDB (`lookup_all_players.php?id=133739`), parsea el JSON y devuelve el array de jugadores.

**Variables de entorno:**

- En el frontend: `NEXT_PUBLIC_API_URL` (URL del backend).
- En el backend: `PORT`, `SPORTSDB_BASE_URL`, `BARCELONA_TEAM_ID`.  
Los archivos `.env` y `.env.local` no se suben al repositorio; se usa `.env.example` como plantilla.

---

## 4. Capturas de pantalla recomendadas para el reporte

Incluye al menos estas capturas en el PDF:

1. **Vista inicial de la aplicación:** Pantalla con el título "Jugadores del FC Barcelona" (o "FC Barcelona Players") y el botón "Cargar Jugadores".
2. **Estado de carga:** Pantalla mostrando el mensaje "Cargando jugadores..." mientras se hace la petición.
3. **Estado de éxito:** Grid de tarjetas con varios jugadores del FC Barcelona (foto, nombre, posición, nacionalidad).
4. **Estructura del proyecto frontend:** Captura del explorador de archivos de WebStorm/IDE mostrando carpetas `src/app`, `src/services`, `src/types`.
5. **Estructura del proyecto backend:** Captura mostrando `src/config`, `src/controllers`, `src/services`, `src/routes`, `src/types`.
6. **Backend en ejecución:** Terminal con el mensaje "Servidor en http://localhost:4000" y "API: GET http://localhost:4000/api/players" (opcional pero refuerza la explicación).

---

## 5. Resumen para la rúbrica

- **Diagrama y justificación SOA:** Apartados 1 y 2.
- **Estructura multirepo:** Tres repositorios independientes (front, back, infra con Docker).
- **Implementación y buenas prácticas:** Variables de entorno, async/await, estados de UI (loading/success/error), CORS en el backend.
- **Flujo de datos:** Cliente → HTTP GET a nuestro backend → Backend → HTTP GET a TheSportsDB → respuesta JSON → Backend → Cliente; el navegador solo habla con nuestro servidor.

Si quieres, en la defensa puedes explicar con este orden: diagrama → flujo HTTP → por qué CORS → por qué .env → qué hace cada capa (rutas, controladores, servicios).
