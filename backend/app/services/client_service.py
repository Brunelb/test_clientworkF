from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.schemas.client_schema import ClientCreate, ClientUpdate

from app.crud.client_crud import (
    create_client,
    get_all_clients,
    get_client_by_id,
    get_client_by_email,
    update_client,
    delete_client
)


def create_client_service(db: Session, client: ClientCreate):
    existing_client = get_client_by_email(db, client.email)

    if existing_client:
        raise HTTPException(
            status_code=409,
            detail="A client with this email already exists"
        )

    return create_client(db, client)


def get_all_clients_service(
    db: Session,
    skip: int = 0,
    limit: int = 10,
    search: str | None = None
):
    return get_all_clients(
        db=db,
        skip=skip,
        limit=limit,
        search=search
    )

def get_client_by_id_service(db: Session, client_id: int):
    client = get_client_by_id(db, client_id)

    if not client:
        raise HTTPException(
            status_code=404,
            detail="Client not found"
        )

    return client


def update_client_service(
    db: Session,
    client_id: int,
    client_data: ClientUpdate
):
    client = get_client_by_id(db, client_id)

    if not client:
        raise HTTPException(
            status_code=404,
            detail="Client not found"
        )

    existing_client = get_client_by_email(db, client_data.email)

    if existing_client and existing_client.id != client_id:
        raise HTTPException(
            status_code=409,
            detail="A client with this email already exists"
        )

    return update_client(db, client_id, client_data)


def delete_client_service(db: Session, client_id: int):
    client = get_client_by_id(db, client_id)

    if not client:
        raise HTTPException(
            status_code=404,
            detail="Client not found"
        )

    return delete_client(db, client_id)