import type { Client, ClientCreate, ClientUpdate } from "../types/client";


const API_URL = "http://127.0.0.1:8000";

export async function getClients(): Promise<Client[]> {
  const response = await fetch(`${API_URL}/clients/`);

  if (!response.ok) {
    throw new Error("Erreur lors du chargement des clients");
  }

  return response.json();
}

export async function createClient(client: ClientCreate): Promise<Client> {
  const response = await fetch(`${API_URL}/clients/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(client),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || "Erreur lors de la création du client");
  }

  return response.json();
}
export async function updateClient(
  clientId: number,
  client: ClientUpdate
): Promise<Client> {
  const response = await fetch(`${API_URL}/clients/${clientId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(client),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || "Erreur lors de la modification du client");
  }

  return response.json();
}

export async function deleteClient(clientId: number): Promise<void> {
  const response = await fetch(`${API_URL}/clients/${clientId}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Erreur lors de la suppression du client");
  }
}