from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env")

    supabase_url: str
    supabase_secret_key: str
    database_url: str
    environment: str = "development"

settings = Settings() # type: ignore[call-arg]