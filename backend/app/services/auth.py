from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
import firebase_admin
from firebase_admin import credentials, auth as firebase_auth

from app.core.config import settings

bearer_scheme = HTTPBearer(auto_error=False)
firebase_app = None


def init_firebase():
    global firebase_app
    if firebase_app:
        return firebase_app

    if not settings.firebase_client_email or not settings.firebase_private_key or not settings.firebase_project_id:
        return None

    cred = credentials.Certificate(
        {
            'type': 'service_account',
            'project_id': settings.firebase_project_id,
            'client_email': settings.firebase_client_email,
            'private_key': settings.firebase_private_key.replace('\\n', '\n')
        }
    )
    firebase_app = firebase_admin.initialize_app(cred, {'projectId': settings.firebase_project_id})
    return firebase_app


async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(bearer_scheme)
):
    if credentials is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail='Missing Authorization header')

    init_firebase()
    try:
        decoded = firebase_auth.verify_id_token(credentials.credentials)
    except Exception:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail='Invalid Firebase token')

    return decoded
