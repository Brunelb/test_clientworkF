from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.dependencies import get_db

from app.schemas.client_schema import (
    ClientCreate,
    ClientUpdate,
    ClientResponse
)

from app.crud.client_crud import (
    create_client,
    get_all_clients,
    get_client_by_id,
    update_client,
    delete_client
)

router = APIRouter(
    prefix="/clients",
    tags=["Clients"]
)


@router.post(
    "/",
    response_model=ClientResponse,
    status_code=201
)
def create_new_client(
    client: ClientCreate,
    db: Session = Depends(get_db)
):

    return create_client(db, client)


@router.get(
    "/",
    response_model=list[ClientResponse]
)
def get_clients(
    db: Session = Depends(get_db)
):

    return get_all_clients(db)


@router.get(
    "/{client_id}",
    response_model=ClientResponse
)
def get_one_client(
    client_id: int,
    db: Session = Depends(get_db)
):

    client = get_client_by_id(db, client_id)

    if not client:
        raise HTTPException(
            status_code=404,
            detail="Client not found"
        )

    return client


@router.put(
    "/{client_id}",
    response_model=ClientResponse
)
def update_one_client(
    client_id: int,
    client_data: ClientUpdate,
    db: Session = Depends(get_db)
):

    client = update_client(
        db,
        client_id,
        client_data
    )

    if not client:
        raise HTTPException(
            status_code=404,
            detail="Client not found"
        )

    return client


@router.delete(
    "/{client_id}"
)
def delete_one_client(
    client_id: int,
    db: Session = Depends(get_db)
):

    client = delete_client(db, client_id)

    if not client:
        raise HTTPException(
            status_code=404,
            detail="Client not found"
        )

    return {
        "message": "Client deleted successfully"
    }