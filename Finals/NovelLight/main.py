import hashlib
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import Session, select

from database import create_db_and_tables, engine
from models import User, Post, Novel, Message


@asynccontextmanager
async def lifespan(app: FastAPI):
    create_db_and_tables()
    yield


app = FastAPI(title="NovelLight API", lifespan=lifespan)

origins = [
    "http://localhost:3000",
    "https://example.com",
    "*",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    return {"message": "Successful"}


@app.post("/Register")
async def register(user: User):
    with Session(engine) as session:
        existing = session.exec(select(User).where(User.username == user.username)).first()
        if existing:
            return {"status": "failed"}

        user.password = hashlib.sha256(user.password.encode()).hexdigest()
        user.role = "user"
        session.add(user)
        session.commit()
        return {"status": "success", "username": user.username, "role": user.role}


@app.post("/Login")
async def login(user: User):
    hashed = hashlib.sha256(user.password.encode()).hexdigest()
    with Session(engine) as session:
        statement = select(User).where(User.username == user.username, User.password == hashed)
        found = session.exec(statement).first()
        if found:
            return {"status": "success", "username": found.username, "role": found.role}
        return {"status": "failed"}


@app.get("/Posts")
async def get_posts():
    with Session(engine) as session:
        statement = select(Post)
        results = session.exec(statement)
        return results.all()


@app.post("/Post")
async def add_post(post: Post):
    with Session(engine) as session:
        found_user = session.exec(select(User).where(User.username == post.author)).first()
        if not found_user:
            return {"status": "unauthorized"}

        session.add(post)
        session.commit()
        session.refresh(post)
        return {"status": "success", "message": post}


@app.post("/Post/{id}/like")
async def like_post(id: int):
    with Session(engine) as session:
        post = session.get(Post, id)
        if not post:
            return {"status": "failed"}

        post.likes += 1
        session.add(post)
        session.commit()
        session.refresh(post)
        return {"status": "success", "message": post}


@app.delete("/Post/{id}")
async def delete_post(id: int, username: str):
    with Session(engine) as session:
        post = session.get(Post, id)
        found_user = session.exec(select(User).where(User.username == username)).first()
        if not post:
            return {"status": "failed"}

        if not found_user or (post.author != found_user.username and found_user.role != "admin"):
            return {"status": "unauthorized"}

        session.delete(post)
        session.commit()
        return {"status": "success"}


@app.get("/Novels")
async def get_novels():
    with Session(engine) as session:
        statement = select(Novel)
        results = session.exec(statement)
        return results.all()


@app.post("/Novel")
async def add_novel(novel: Novel, username: str):
    with Session(engine) as session:
        found_user = session.exec(select(User).where(User.username == username)).first()
        if not found_user or found_user.role != "admin":
            return {"status": "unauthorized"}

        session.add(novel)
        session.commit()
        session.refresh(novel)
        return {"status": "success", "message": novel}


@app.get("/Messages")
async def get_messages():
    with Session(engine) as session:
        statement = select(Message)
        results = session.exec(statement)
        return results.all()


@app.post("/Message/{id}/reply")
async def reply_message(id: int, username: str, reply: str):
    with Session(engine) as session:
        msg = session.get(Message, id)
        found_user = session.exec(select(User).where(User.username == username)).first()
        if not found_user:
            return {"status": "unauthorized"}
        if not msg:
            return {"status": "failed"}

        msg.reply = username + ": " + reply
        session.add(msg)
        session.commit()
        session.refresh(msg)
        return {"status": "success", "message": msg}
