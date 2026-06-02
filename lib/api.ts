import { AuditoriaRes } from "./types";

const API_BASE_URL = "https://eklipse.grupoclinicamedicos.com:8002/v4";

export async function fetchAuditorias(
  startDate: string,
  endDate: string
): Promise<AuditoriaRes[]> {
  const token = 'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJGLkdpS0hFMjhXVWw2OHlXT2lUa1c1T3lkSzY2RmMxNHU2WUhRTThGQkJhb3BqV200TnpLUW95b190eXBVNXR5WEJaT0JVWkRIS3pFSVA2T2pSZ05OZz09IiwiZGNtIjoiMTA2NTgxOTUwMyIsImZubSI6IkVOUklRVUUgSk9TRSBERSBBUk1BUyBPU0lBIiwic3ViIjoiQUxUQUNFTlRSTyIsImlhdCI6MTc3OTg5ODk5OSwiZXhwIjoxNzgwNTAzNzk5fQ.9VSHQskgD0ZuPEw5KSalXeBFcj5QG6nCCy9VzUKHqoyZ5K2Hp5WgrZ1gL7rV0CSKflsUD2b5CIIvd9ldIRno-g';
  
  if (!token) {
    throw new Error("API token no configurado");
  }

  const url = `${API_BASE_URL}/auditoria/reporte?start=${startDate}&end=${endDate}`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Error al consultar auditorias: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  return data;
}

export function formatDateForAPI(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
