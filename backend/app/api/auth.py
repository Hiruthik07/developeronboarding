from fastapi import APIRouter, Depends
from app.services.auth import get_current_user

router = APIRouter(prefix='/auth', tags=['auth'])


@router.get('/me', summary='Return the current Firebase user')
async def read_me(user=Depends(get_current_user)):
    return {
        'uid': user.get('uid'),
        'email': user.get('email'),
        'name': user.get('name')
    }
