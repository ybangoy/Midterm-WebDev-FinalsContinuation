import hashlib
from sqlmodel import Session, select

from database import create_db_and_tables, engine
from models import User, Post, Novel, Message


def main():
    create_db_and_tables()

    with Session(engine) as session:
        if not session.exec(select(User)).first():
            user1 = User(
                username="gwapo",
                password=hashlib.sha256("123".encode()).hexdigest(),
                role="admin",
            )
            user2 = User(
                username="rodel",
                password=hashlib.sha256("123".encode()).hexdigest(),
                role="user",
            )
            session.add(user1)
            session.add(user2)

        if not session.exec(select(Post)).first():
            post1 = Post(
                author="gwapo",
                content="Just finished reading chapter 3,213 of Shadow Slave instead of doing my assignment. Sunny is the GOAT.",
                likes=5,
            )
            post2 = Post(
                author="rodel",
                content="Anyone here finished Omniscient Reader's Viewpoint? That 514th chapter + epilogue broke my heart bro 10/10.",
                likes=3,
            )
            session.add(post1)
            session.add(post2)

        if not session.exec(select(Novel)).first():
            novel1 = Novel(
                title="Shadow Slave",
                chapters="3,213",
                description="The story follows Sunny, who grows up in poverty and is chosen by the Nightmare Spell to become one of the Awakened, gaining supernatural powers.",
                image="../assets/img/novel1.png",
            )
            novel2 = Novel(
                title="Solo Leveling",
                chapters="270",
                description="Weakest hunter becomes the strongest hunter.",
                image="../assets/img/novel2.png",
            )
            novel3 = Novel(
                title="Omniscient Reader's Viewpoint",
                chapters="514 + 37 epilogue",
                description='Kim Dokja is an ordinary office worker whose sole interest is reading his favorite web novel, "Three Ways to Survive in a Ruined World". For over a decade, he was the only consistent reader sticking through all 3,149 chapters while everyone else gave up.',
                image="../assets/img/novel3.png",
            )
            session.add(novel1)
            session.add(novel2)
            session.add(novel3)

        if not session.exec(select(Message)).first():
            msg1 = Message(
                sender="Rodel",
                content="Bro stop gooning webnovels we have a webdev task today! Also let me copy please..?",
            )
            msg2 = Message(
                sender="Truck-kun",
                content="Hello you have been reading isekai novels for 10 hours. Do you want to be reincarnated into a fantasy world or finish your goddamn task first?",
            )
            session.add(msg1)
            session.add(msg2)

        session.commit()


if __name__ == "__main__":
    main()
