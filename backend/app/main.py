from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base
import models
import threading
from simulator import generate_speed
from sqlalchemy.orm import Session
from database import SessionLocal
from models import SpeedData
from fastapi import WebSocket, WebSocketDisconnect
from websocket import manager
import asyncio

app = FastAPI(title="Speedometer API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

@app.on_event("startup")
def startup():
    thread = threading.Thread(target=generate_speed, daemon=True)
    thread.start()


@app.get("/")
def home():
    return {
        "status": "Running",
        "message": "Speedometer Backend Started Successfully"
    }

@app.get("/latest-speed")
def latest_speed():
    db = SessionLocal()

    latest = (
        db.query(SpeedData)
        .order_by(SpeedData.id.desc())
        .first()
    )

    db.close()

    if latest:
        return {
            "speed": latest.speed,
            "timestamp": str(latest.timestamp)
        }

    return {
        "speed": 0
    }

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)

    try:
        while True:
            db = SessionLocal()

            latest = (
                db.query(SpeedData)
                .order_by(SpeedData.id.desc())
                .first()
            )

            if latest:
                await manager.broadcast({
                    "speed": latest.speed,
                    "timestamp": str(latest.timestamp)
                })

            db.close()

            await asyncio.sleep(1)

    except WebSocketDisconnect:
        manager.disconnect(websocket)