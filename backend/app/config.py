from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    ALLOWED_ORIGINS: str = (
        "http://localhost:3000,https://resilink.co.in,https://www.resilink.co.in"
    )
    RATE_LIMIT: str = "30/minute"
    LOG_LEVEL: str = "INFO"
    ENV: str = "development"

    @property
    def allowed_origins_list(self) -> list[str]:
        return [o.strip() for o in self.ALLOWED_ORIGINS.split(",") if o.strip()]


settings = Settings()
