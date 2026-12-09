from sqlmodel import Field, SQLModel


class User(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    username: str
    password: str
    role: str = "user"


class Post(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    author: str
    content: str
    likes: int = 0


class Novel(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    title: str
    chapters: str
    description: str
    image: str = "../assets/img/novel1.png"


class Message(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    sender: str
    content: str
    reply: str = ""
