from pydantic import BaseModel


class PlayerBase(BaseModel):
    name: str
    team: str
    position: str
    nationality: str | None
    season: str
    goals: int
    assists: int
    appearances: int
    minutes_played: int
    photo_url: str | None


class PlayerRead(PlayerBase):
    id: int
    external_id: int

    model_config = {"from_attributes": True}
