from fastapi import FastAPI

from app.database.connection import engine
from app.database.base import Base

from app.models.client_model import Client

from app.routes.client_route import router as client_router


Base.metadata.create_all(bind=engine)

app = FastAPI()


app.include_router(client_router)


@app.get("/")
def home():
    return {
        "message": "FastAPI is running"
    }