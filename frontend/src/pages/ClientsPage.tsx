import { useEffect, useState } from "react";

import type { Client, ClientCreate } from "../types/client";

import {
  createClient,
  deleteClient,
  getClients,
  updateClient,
} from "../api/clientApi";

import Navbar from "../components/Navbar";
import ClientList from "../components/ClientList";
import ClientFormModal from "../components/ClientFormModal";
import ConfirmModal from "../components/ConfirmModal";
import Toast from "../components/Toast";
import LoadingSpinner from "../components/LoadingSpinner";

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedClient, setSelectedClient] =
    useState<Client | null>(null);

  const [isFormOpen, setIsFormOpen] = useState(false);

  const [clientToDelete, setClientToDelete] =
    useState<Client | null>(null);

  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  async function loadClients() {
    try {
      setLoading(true);

      const data = await getClients();

      setClients(data);
    } catch (error) {
      showToast("Erreur lors du chargement", "error");
    } finally {
      setLoading(false);
    }
  }

  function showToast(
    message: string,
    type: "success" | "error"
  ) {
    setToast({ message, type });

    setTimeout(() => {
      setToast(null);
    }, 3000);
  }

  async function handleSubmitClient(
    client: ClientCreate
  ) {
    try {
      if (selectedClient) {
        await updateClient(selectedClient.id, client);

        showToast(
          "Client modifié avec succès",
          "success"
        );
      } else {
        await createClient(client);

        showToast(
          "Client ajouté avec succès",
          "success"
        );
      }

      setSelectedClient(null);

      await loadClients();
    } catch (error) {
      if (error instanceof Error) {
        showToast(error.message, "error");
      } else {
        showToast("Une erreur est survenue", "error");
      }
    }
  }

  async function confirmDeleteClient() {
    if (!clientToDelete) return;

    try {
      await deleteClient(clientToDelete.id);

      showToast(
        "Client supprimé avec succès",
        "success"
      );

      setClientToDelete(null);

      await loadClients();
    } catch (error) {
      showToast(
        "Erreur lors de la suppression",
        "error"
      );
    }
  }

  function handleOpenCreateModal() {
    setSelectedClient(null);
    setIsFormOpen(true);
  }

  function handleEditClient(client: Client) {
    setSelectedClient(client);
    setIsFormOpen(true);
  }

  useEffect(() => {
    loadClients();
  }, []);

  return (
    <>
      <Navbar />

      <main className="container">
        <div className="page-header">
          <div>
            <h1>Clients</h1>
            <p>
              Gérez vos clients simplement.
            </p>
          </div>

          <button
            className="btn-primary"
            onClick={handleOpenCreateModal}
          >
            + Nouveau client
          </button>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : (
          <ClientList
            clients={clients}
            onDelete={(id : number) => {
              const client = clients.find(
                (c) => c.id === id
              );

              if (client) {
                setClientToDelete(client);
              }
            }}
            onEdit={handleEditClient}
          />
        )}

        <ClientFormModal
          isOpen={isFormOpen}
          selectedClient={selectedClient}
          onClose={() => {
            setIsFormOpen(false);
            setSelectedClient(null);
          }}
          onSubmit={handleSubmitClient}
        />

        {clientToDelete && (
          <ConfirmModal
            title="Supprimer le client"
            message={`Voulez-vous vraiment supprimer ${clientToDelete.first_name} ${clientToDelete.last_name} ?`}
            onCancel={() =>
              setClientToDelete(null)
            }
            onConfirm={confirmDeleteClient}
          />
        )}

        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
          />
        )}
      </main>
    </>
  );
}