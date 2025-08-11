import os
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from dotenv import load_dotenv
from pathlib import Path

# Build an explicit path to the .env file in the project root
# This makes the code more reliable, regardless of where you run the script from.
# It goes up 4 levels from this file (config -> app -> backend -> packages -> root)
env_path = Path(__file__).resolve().parents[4] / '.env'
load_dotenv(dotenv_path=env_path)

SQLALCHEMY_DATABASE_URL = os.getenv("DATABASE_URL")

# Check if the DATABASE_URL was loaded correctly
if SQLALCHEMY_DATABASE_URL is None:
    raise ValueError("DATABASE_URL not found in .env file. Please check your .env file.")
# Create the SQLAlchemy engine
# Only pass SQLite-specific connect args when using SQLite
is_sqlite = SQLALCHEMY_DATABASE_URL.startswith("sqlite")

if is_sqlite:
    engine = create_engine(
        SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
    )
else:
    engine = create_engine(SQLALCHEMY_DATABASE_URL)
# Each instance of the SessionLocal class will be a new database session.
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base class that our ORM models will inherit from
Base = declarative_base()