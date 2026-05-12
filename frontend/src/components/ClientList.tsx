import type { Client } from "../types/client";

interface ClientListProps {
  clients: Client[];
  onDelete: (clientId: number) => Promise<void>;
  onEdit: (client: Client) => void;
}

export default function ClientList({ clients, onDelete, onEdit }: ClientListProps) {
  if (clients.length === 0) {
    return <p>Aucun client trouvé.</p>;
  }

  return (
    <div className="client-list">
      {clients.map((client) => (
        <div className="client-card" key={client.id}>
          <h3>
            {client.first_name} {client.last_name}
          </h3>

          <p>{client.email}</p>
          <p>{client.phone || "Aucun téléphone"}</p>

          <button onClick={() => onEdit(client)}>Modifier</button>
          <br />
          <button onClick={() => onDelete(client.id)}>Supprimer</button>
        </div>
      ))}
    </div>
  );
}