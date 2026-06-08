from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.models.player import Player
from app.schemas.player import PlayerRead

router = APIRouter(prefix="/players", tags=["players"])


@router.get("/", response_model=list[PlayerRead])
async def list_players(
    season: str = "2024",
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Player).where(Player.season == season).order_by(Player.goals.desc())
    )
    return result.scalars().all()


@router.get("/{player_id}", response_model=PlayerRead)
async def get_player(player_id: int, db: AsyncSession = Depends(get_db)):
    player = await db.get(Player, player_id)
    if not player:
        raise HTTPException(status_code=404, detail="Player not found")
    return player
