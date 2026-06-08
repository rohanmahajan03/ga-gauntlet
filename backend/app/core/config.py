import json
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    database_url: str = "postgresql+asyncpg://postgres:postgres@localhost:5432/ga_gauntlet"
    football_data_api_key: str = ""
    cors_origins: str = "http://localhost:5173"

    def get_cors_origins(self) -> list[str]:
        try:
            result = json.loads(self.cors_origins)
            return result if isinstance(result, list) else [result]
        except json.JSONDecodeError:
            return [o.strip() for o in self.cors_origins.split(",")]


settings = Settings()
