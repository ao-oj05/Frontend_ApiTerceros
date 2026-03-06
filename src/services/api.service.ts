// El frontend solo habla con NUESTRO backend, no con la API externa.
// La URL del backend va en .env para poder cambiarla sin tocar código.

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export async function getBarcelonaPlayers() {
  const response = await fetch(`${API_URL}/api/players`);

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error || "No se pudieron cargar los jugadores");
  }

  return response.json();
}
