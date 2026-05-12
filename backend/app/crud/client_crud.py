from sqlalchemy.orm import Session

from app.models.client_model import Client
from app.schemas.client_schema import ClientCreate, ClientUpdate


def create_client(db: Session, client: ClientCreate):

    new_client = Client(
        first_name=client.first_name,
        last_name=client.last_name,
        email=client.email,
        phone=client.phone
    )

    db.add(new_client)

    db.commit()

    db.refresh(new_client)

    return new_client


def get_all_clients(
    db: Session,
    skip: int = 0,
    limit: int = 10,
    search: str | None = None
):
    query = db.query(Client)

    if search:
        search_pattern = f"%{search}%"

        query = query.filter(
            (Client.first_name.ilike(search_pattern)) |
            (Client.last_name.ilike(search_pattern)) |
            (Client.email.ilike(search_pattern))
        )

    return query.offset(skip).limit(limit).all()

def get_client_by_id(db: Session, client_id: int):

    return db.query(Client).filter(Client.id == client_id).first()


def update_client(
    db: Session,
    client_id: int,
    client_data: ClientUpdate
):

    client = db.query(Client).filter(
        Client.id == client_id
    ).first()

    if not client:
        return None

    client.first_name = client_data.first_name
    client.last_name = client_data.last_name
    client.email = client_data.email
    client.phone = client_data.phone

    db.commit()

    db.refresh(client)

    return client


def delete_client(db: Session, client_id: int):

    client = db.query(Client).filter(
        Client.id == client_id
    ).first()

    if not client:
        return None

    db.delete(client)

    db.commit()

    return client

def get_client_by_email(db: Session, email: str):
    return db.query(Client).filter(Client.email == email).first()