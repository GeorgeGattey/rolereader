from pydantic_settings import BaseSettings, SettingsConfigDict

"""
Why config?

GOOD
Singleton Pattern:

'''
from config import settings
jwks_url = f"{settings.supabase_url}/auth/v1/.well-known/jwks.json"
'''

config.py gives easy access to envs with settings.""

BAD

otherwise you would have repetitive code that introduces silent failures and unnecessary type requirements

e.g.

'''
# database.py
import os
from dotenv import load_dotenv
from sqlalchemy import create_engine

load_dotenv()  # must run before os.environ is read, and before this if another file already imported os and read env vars first

database_url = os.environ.get("DATABASE_URL")
if database_url is None:
    raise ValueError("DATABASE_URL is not set")

engine = create_engine(database_url)
'''

"""
class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env")

    supabase_url: str
    supabase_secret_key: str
    database_url: str
    environment: str = "development"

settings = Settings() # type: ignore[call-arg]