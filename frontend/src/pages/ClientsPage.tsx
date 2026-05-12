import { useEffect, useState } from "react";

import type { Client, ClientCreate } from "../types/client";
import {
  createClient,
  deleteClient,
  getClients,
  updateClient,
} from "../api/clientApi";

import ClientForm from "../components/ClientForm";
import ClientList from "../components/ClientList";

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  async function loadClients() {
    try {
      const data = await getClients();
      setClients(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur inconnue");
    }
  }

  async function handleSubmitClient(client: ClientCreate) {
    try {
      setError(null);

      if (selectedClient) {
        await updateClient(selectedClient.id, client);
        setSelectedClient(null);
      } else {
        await createClient(client);
      }

      await loadClients();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur inconnue");
    }
  }

  async function handleDeleteClient(clientId: number) {
    try {
      setError(null);
      await deleteClient(clientId);
      await loadClients();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur inconnue");
    }
  }

  useEffect(() => {
    loadClients();
  }, []);

  return (
    <main className="container">
      <h1>Gestion des clients</h1>

      {error && <p className="error">{error}</p>}

      <ClientForm
        onSubmit={handleSubmitClient}
        selectedClient={selectedClient}
        onCancelEdit={() => setSelectedClient(null)}
      />

      <ClientList
        clients={clients}
        onDelete={handleDeleteClient}
        onEdit={setSelectedClient}
      />
    </main>
  );
}