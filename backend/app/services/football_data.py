import httpx

from app.core.config import settings

BASE_URL = "https://api.football-data.org/v4"
PL_COMPETITION_ID = "PL"


def _headers() -> dict:
    return {"X-Auth-Token": settings.football_data_api_key}


async def fetch_pl_scorers(season: str | None = None) -> list[dict]:
    params = {}
    if season:
        params["season"] = season

    async with httpx.AsyncClient() as client:
        response = await client.get(
            f"{BASE_URL}/competitions/{PL_COMPETITION_ID}/scorers",
            headers=_headers(),
            params=params,
            timeout=10.0,
        )
        response.raise_for_status()
        data = response.json()
        return data.get("scorers", [])
