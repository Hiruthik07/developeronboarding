from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from random import random

from app.services.auth import get_current_user
from app.database import get_session
from app.database.models import Note

router = APIRouter(prefix='/items', tags=['items'])


class NoteCreate(BaseModel):
    title: str
    embedding: list[float] | None = None


@router.get('', summary='List sample vector-backed notes')
async def list_notes(
    session: AsyncSession = Depends(get_session),
    user=Depends(get_current_user)
):
    result = await session.execute(select(Note))
    notes = result.scalars().all()
    return {'items': [note.to_dict() for note in notes]}


@router.post('', summary='Create a note with optional vector embedding')
async def create_note(
    payload: NoteCreate,
    session: AsyncSession = Depends(get_session),
    user=Depends(get_current_user)
):
    embedding = payload.embedding or [round(random(), 4) for _ in range(8)]
    note = Note(title=payload.title, embedding=embedding)
    session.add(note)
    await session.commit()
    await session.refresh(note)
    return note.to_dict()
