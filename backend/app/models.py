from sqlalchemy import Column, Integer, Float, DateTime
from datetime import datetime
from database import Base


class SpeedData(Base):
    __tablename__ = "speed_data"

    id = Column(Integer, primary_key=True, index=True)
    speed = Column(Float, nullable=False)
    timestamp = Column(DateTime, default=datetime.utcnow)