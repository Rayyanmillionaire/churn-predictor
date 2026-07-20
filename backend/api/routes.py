import io
import pandas as pd
from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
from supabase import Client
from dependencies import get_user_supabase
from services.churn_scorer import calculate_churn_risk

router = APIRouter()

class CustomerModel(BaseModel):
    id: str
    business_id: str
    name: str
    phone: Optional[str] = None
    join_date: Optional[str] = None
    plan_type: Optional[str] = None
    last_visit_date: Optional[str] = None
    last_payment_date: Optional[str] = None
    total_visits: int = 0
    total_payments_made: int = 0
    status: str = "active"

class PredictionModel(BaseModel):
    customer_id: str
    risk_score: int
    risk_level: str

def get_business_id(supabase: Client):
    # RLS ensures we only get our own business
    res = supabase.table('businesses').select('id').execute()
    if not res.data:
        raise HTTPException(status_code=400, detail="Business not found for user. Have you created one?")
    return res.data[0]['id']

@router.get("/customers", response_model=List[dict])
async def get_customers(supabase: Client = Depends(get_user_supabase)):
    try:
        # Fetch customers and their latest predictions
        customers_res = supabase.table('customers').select('*').execute()
        predictions_res = supabase.table('predictions').select('*').execute()
        
        customers = customers_res.data
        predictions = {p['customer_id']: p for p in predictions_res.data}
        
        result = []
        for c in customers:
            customer_data = c.copy()
            pred = predictions.get(c['id'])
            if pred:
                customer_data['riskScore'] = pred['risk_score']
                customer_data['riskLevel'] = pred['risk_level']
            else:
                customer_data['riskScore'] = 0
                customer_data['riskLevel'] = "Unknown"
            # Format dates nicely for the frontend if needed
            result.append(customer_data)
            
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/customers/upload")
async def upload_customers_csv(file: UploadFile = File(...), supabase: Client = Depends(get_user_supabase)):
    if not file.filename.endswith('.csv'):
        raise HTTPException(status_code=400, detail="Only CSV files are allowed")
    
    try:
        contents = await file.read()
        df = pd.read_csv(io.BytesIO(contents))
        
        # Expect columns: name, phone, join_date, plan_type, last_visit_date, last_payment_date, total_visits, total_payments
        required_cols = {'name'}
        if not required_cols.issubset(set(df.columns)):
            raise HTTPException(status_code=400, detail="CSV must contain at least a 'name' column")
        
        business_id = get_business_id(supabase)
        
        records_to_insert = []
        for _, row in df.iterrows():
            record = {
                "business_id": business_id,
                "name": str(row['name']) if pd.notna(row.get('name')) else "Unknown",
                "phone": str(row['phone']) if pd.notna(row.get('phone')) else None,
                "join_date": str(row['join_date']) if pd.notna(row.get('join_date')) else None,
                "plan_type": str(row['plan_type']) if pd.notna(row.get('plan_type')) else None,
                "last_visit_date": str(row['last_visit_date']) if pd.notna(row.get('last_visit_date')) else None,
                "last_payment_date": str(row['last_payment_date']) if pd.notna(row.get('last_payment_date')) else None,
                "total_visits": int(row['total_visits']) if pd.notna(row.get('total_visits')) else 0,
                "total_payments_made": int(row['total_payments']) if pd.notna(row.get('total_payments')) else 0,
            }
            records_to_insert.append(record)
            
        if records_to_insert:
            supabase.table('customers').insert(records_to_insert).execute()
            
        return {"message": f"Successfully processed {len(records_to_insert)} customers"}
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/predict")
async def generate_predictions(supabase: Client = Depends(get_user_supabase)):
    try:
        customers_res = supabase.table('customers').select('*').execute()
        customers = customers_res.data
        
        predictions_to_insert = []
        for c in customers:
            score, level = calculate_churn_risk(c)
            # Remove old prediction (or handle upsert). For simplicity, we just insert and maybe we should delete old ones or use upsert.
            # Upsert requires primary key or unique constraint. We'll just delete existing for this customer first.
            supabase.table('predictions').delete().eq('customer_id', c['id']).execute()
            
            predictions_to_insert.append({
                "customer_id": c['id'],
                "risk_score": score,
                "risk_level": level
            })
            
        if predictions_to_insert:
            supabase.table('predictions').insert(predictions_to_insert).execute()
            
        return {"message": "Predictions generated successfully", "count": len(predictions_to_insert)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/predictions")
async def get_predictions(supabase: Client = Depends(get_user_supabase)):
    try:
        # We need customers and their predictions
        customers_res = supabase.table('customers').select('*').execute()
        predictions_res = supabase.table('predictions').select('*').execute()
        
        customers = {c['id']: c for c in customers_res.data}
        
        result = []
        for p in predictions_res.data:
            c = customers.get(p['customer_id'])
            if c:
                combined = c.copy()
                combined.update(p)
                result.append(combined)
                
        # Sort by risk_score descending
        result.sort(key=lambda x: x.get('risk_score', 0), reverse=True)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/customers/{customer_id}/contact")
async def log_contact(customer_id: str, note: str, outcome: str, supabase: Client = Depends(get_user_supabase)):
    try:
        data = {
            "customer_id": customer_id,
            "note": note,
            "outcome": outcome
        }
        res = supabase.table('contact_log').insert(data).execute()
        return {"message": "Contact logged successfully", "log": res.data[0]}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
