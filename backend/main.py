from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.api import health, auth, items
from app.services.auth import init_firebase
from app.database import init_db

app = FastAPI(title='Dev Onboarding API', version='0.1.0')

allowed_origins = [o.strip() for o in (settings.allowed_origins or '*').split(',')]
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins if allowed_origins != ['*'] else ['*'],
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*']
)

@app.on_event('startup')
async def startup_event():
    init_firebase()
    await init_db()

app.include_router(health.router, prefix='/api')
app.include_router(auth.router, prefix='/api')
app.include_router(items.router, prefix='/api')

@app.get('/')
async def root():
    return {'message': 'Dev Onboarding API'}
