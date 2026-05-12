from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.dependencies import get_db

from app.schemas.client_schema import (
    ClientCreate,
    ClientUpdate,
    ClientResponse
)

from app.services.client_service import (
    create_client_service,
    get_all_clients_service,
    get_client_by_id_service,
    update_client_service,
    delete_client_service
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
    return create_client_service(db, client)


@router.get(
    "/",
    response_model=list[ClientResponse]
)
def get_clients(
    skip: int = 0,
    limit: int = 10,
    search: str | None = None,
    db: Session = Depends(get_db)
):
    return get_all_clients_service(
        db=db,
        skip=skip,
        limit=limit,
        search=search
    )

@router.get(
    "/{client_id}",
    response_model=ClientResponse
)
def get_one_client(
    client_id: int,
    db: Session = Depends(get_db)
):
    return get_client_by_id_service(db, client_id)


@router.put(
    "/{client_id}",
    response_model=ClientResponse
)
def update_one_client(
    client_id: int,
    client_data: ClientUpdate,
    db: Session = Depends(get_db)
):
    return update_client_service(db, client_id, client_data)


@router.delete(
    "/{client_id}"
)
def delete_one_client(
    client_id: int,
    db: Session = Depends(get_db)
):
    delete_client_service(db, client_id)

    return {
        "message": "Client deleted successfully"
    }