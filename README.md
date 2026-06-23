# 🚗 Real-Time Speedometer Dashboard

## Overview

A full-stack web application that simulates vehicle speed in real time.

## Technologies Used

- React (Vite)
- FastAPI
- PostgreSQL
- SQLAlchemy
- WebSocket
- Docker

## Features

- Live Speedometer Dashboard
- Random Speed Generator
- PostgreSQL Database
- REST API
- WebSocket Real-Time Updates

## Folder Structure

```
Speedometer-app
│
├── backend
├── frontend
├── docker-compose.yml
└── README.md
```

## Installation

### Clone

```bash
git clone <repository-url>
```

### Backend

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

cd app

python -m uvicorn main:app --reload
```

### Frontend

```bash
cd frontend

npm install

npm run dev
```

## API

### Home

```
GET /
```

### Latest Speed

```
GET /latest-speed
```

### WebSocket

```
ws://127.0.0.1:8000/ws
```

## Screenshots

(Add your screenshots here)

## Author

Bajrang Jadhav