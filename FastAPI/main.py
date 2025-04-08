from fastapi import FastAPI
from fastapi.responses import Response
from fastapi.middleware.cors import CORSMiddleware

from routes.route import router

app = FastAPI()

app.include_router(router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000","http://192.168.1.4:3000"],#add current ip
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
