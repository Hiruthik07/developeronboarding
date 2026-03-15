from fastapi import APIRouter

router = APIRouter(prefix='/health', tags=['health'])


@router.get('', summary='Healthcheck')
async def healthcheck():
  return {'status': 'ok'}
