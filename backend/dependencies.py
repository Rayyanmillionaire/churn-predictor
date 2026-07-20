import os
from fastapi import Depends, HTTPException, Security
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from supabase import create_client, Client
from dotenv import load_dotenv

load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

if not SUPABASE_URL or not SUPABASE_KEY:
    raise RuntimeError("SUPABASE_URL and SUPABASE_KEY must be set in environment")

security = HTTPBearer()

def get_user_supabase(credentials: HTTPAuthorizationCredentials = Security(security)) -> Client:
    """
    Dependency to get an authenticated Supabase client for the current request.
    This ensures RLS policies are applied based on the logged-in user.
    """
    token = credentials.credentials
    try:
        # Create a fresh client for this request
        supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)
        # Set the JWT for this client instance
        supabase.postgrest.auth(token)
        return supabase
    except Exception as e:
        raise HTTPException(status_code=401, detail="Invalid authentication credentials")
