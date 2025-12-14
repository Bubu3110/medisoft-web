// src/Config/api.js
// ---------------------------------------------
// Configuración centralizada de la API Medisoft
// (hosteada en Hostinger)
// ---------------------------------------------
//
// Acá defino en una sola constante la URL base de mi API PHP.
// Esa URL apunta a la carpeta donde tengo todos los scripts
// (login, registro, incidentes, etc.).
//
// Si mañana cambio de hosting o de carpeta, sólo tengo que
// actualizar esta constante y el resto de la web sigue funcionando.
//
export const API_BASE_URL =
  "https://medisoft.com.ar/medisoft_api/api/medisoft_api";

//
// Helper genérico para hacer un POST en formato JSON a cualquier
// endpoint PHP de mi API.
//
// Lo uso para no repetir el fetch en cada pantalla:
//  - le paso el nombre del archivo PHP (endpoint)
//  - le paso el payload (objeto JS)
//  - él se encarga de hacer el fetch, parsear el JSON
//    y lanzar un error si algo salió mal.
//
export async function postJson(endpoint, payload) {
  // Armo la URL completa combinando la base + el endpoint
  const response = await fetch(`${API_BASE_URL}/${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json", // le digo al backend que mando JSON
    },
    body: JSON.stringify(payload), // convierto el objeto JS en JSON
  });

  // Intento convertir siempre la respuesta en JSON.
  // Si por algún motivo no viene un JSON válido, devuelvo un objeto vacío.
  const data = await response.json().catch(() => ({}));

  // Si el HTTP no fue 2xx o el backend me marca ok=false,
  // construyo un mensaje de error usando lo que venga del PHP.
  if (!response.ok || data.ok === false) {
    const msg =
      data.message ||
      data.error ||
      "Error en la comunicación con el servidor.";
    throw new Error(msg);
  }

  // Si todo salió bien, retorno el JSON ya parseado.
  return data;
}

// Más adelante, si lo necesito, puedo agregar helpers similares
// para GET (getJson), PUT, DELETE, etc. y centralizar todas las
// llamadas a la API en este archivo.
