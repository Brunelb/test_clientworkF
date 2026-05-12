import { useEffect, useState } from "react";
import type { Client, ClientCreate } from "../types/client";

interface ClientFormProps {
  onSubmit: (client: ClientCreate) => Promise<void>;
  selectedClient: Client | null;
  onCancelEdit: () => void;
}

export default function ClientForm({
  onSubmit,
  selectedClient,
  onCancelEdit,
}: ClientFormProps) {
  const [formData, setFormData] = useState<ClientCreate>({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedClient) {
      setFormData({
        first_name: selectedClient.first_name,
        last_name: selectedClient.last_name,
        email: selectedClient.email,
        phone: selectedClient.phone || "",
      });
    }
  }, [selectedClient]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    try {
      await onSubmit(formData);

      setFormData({
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="client-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Prénom"
        value={formData.first_name}
        onChange={(e) =>
          setFormData({ ...formData, first_name: e.target.value })
        }
        required
      />

      <input
        type="text"
        placeholder="Nom"
        value={formData.last_name}
        onChange={(e) =>
          setFormData({ ...formData, last_name: e.target.value })
        }
        required
      />

      <input
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        required
      />

      <input
        type="text"
        placeholder="Téléphone"
        value={formData.phone}
        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
      />

      <button type="submit" disabled={loading}>
        {loading
          ? "Enregistrement..."
          : selectedClient
          ? "Modifier"
          : "Ajouter"}
      </button>

      {selectedClient && (
        <button type="button" onClick={onCancelEdit}>
          Annuler
        </button>
      )}
    </form>
  );
}