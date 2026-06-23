import random
import time

from database import SessionLocal
from models import SpeedData


def generate_speed():
    db = SessionLocal()

    while True:
        speed = round(random.uniform(20, 120), 2)

        record = SpeedData(speed=speed)

        db.add(record)
        db.commit()

        print(f"Speed Generated: {speed} km/h")

        time.sleep(1)