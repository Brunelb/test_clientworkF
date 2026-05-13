import { useEffect, useState } from "react";
import type { Client, ClientCreate } from "../types/client";

interface ClientFormModalProps {
  isOpen: boolean;
  selectedClient: Client | null;
  onClose: () => void;
  onSubmit: (client: ClientCreate) => Promise<void>;
}

export default function ClientFormModal({
  isOpen,
  selectedClient,
  onClose,
  onSubmit,
}: ClientFormModalProps) {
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
    } else {
      setFormData({
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
      });
    }
  }, [selectedClient, isOpen]);

  if (!isOpen) return null;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    try {
      await onSubmit(formData);
      onClose();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <div className="modal-header">
          <div>
            <h2>{selectedClient ? "Modifier le client" : "Nouveau client"}</h2>
            <p>
              {selectedClient
                ? "Modifiez les informations du client."
                : "Ajoutez un nouveau client à votre liste."}
            </p>
          </div>

          <button className="icon-button" type="button" onClick={onClose}>
            ×
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Prénom</label>
            <input
              type="text"
              value={formData.first_name}
              onChange={(e) =>
                setFormData({ ...formData, first_name: e.target.value })
              }
              required
            />
          </div>

          <div className="form-group">
            <label>Nom</label>
            <input
              type="text"
              value={formData.last_name}
              onChange={(e) =>
                setFormData({ ...formData, last_name: e.target.value })
              }
              required
            />
          </div>

          <div className="form-group full">
            <label>Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              required
            />
          </div>

          <div className="form-group full">
            <label>Téléphone</label>
            <input
              type="text"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
            />
          </div>

          <div className="modal-actions">
            <button className="btn-secondary" type="button" onClick={onClose}>
              Annuler
            </button>

            <button className="btn-primary" type="submit" disabled={loading}>
              {loading
                ? "Enregistrement..."
                : selectedClient
                ? "Modifier"
                : "Ajouter"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}