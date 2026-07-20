from fastapi import APIRouter, UploadFile, File, HTTPException
import pandas as pd
import io
from services.churn_scorer import calculate_risk_score
from typing import List

router = APIRouter()

# Mock database for MVP local development since we don't have Supabase configured yet
mock_customers = []
mock_predictions = {}
mock_contact_logs = []

@router.post("/customers/upload")
async def upload_customers(file: UploadFile = File(...)):
    if not file.filename.endswith('.csv'):
        raise HTTPException(status_code=400, detail="Invalid file type. Please upload a CSV.")
    
    contents = await file.read()
    try:
        df = pd.read_csv(io.StringIO(contents.decode('utf-8')))
        
        # Expected columns: id, name, phone, join_date, plan_type, last_visit_date, last_payment_date, total_visits, total_payments_made
        required_cols = ['name', 'phone', 'join_date', 'last_visit_date', 'last_payment_date']
        for col in required_cols:
            if col not in df.columns:
                raise HTTPException(status_code=400, detail=f"Missing required column: {col}")
                
        # In a real app, this would insert into Supabase
        records = df.to_dict(orient='records')
        for i, record in enumerate(records):
            if 'id' not in record:
                record['id'] = str(i + 1)
            mock_customers.append(record)
            
        return {"message": f"Successfully processed {len(records)} customers"}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/customers")
async def get_customers():
    # Return customers with their latest predictions
    result = []
    for c in mock_customers:
        pred = mock_predictions.get(c['id'], {"risk_score": 0, "risk_level": "Unknown"})
        c_copy = c.copy()
        c_copy.update(pred)
        result.append(c_copy)
    return result

@router.post("/predict")
async def predict_churn():
    count = 0
    for customer in mock_customers:
        score_data = calculate_risk_score(customer)
        mock_predictions[customer['id']] = score_data
        count += 1
    return {"message": f"Updated predictions for {count} customers"}

@router.get("/predictions")
async def get_predictions():
    # Sort customers by risk score descending
    customers_with_scores = []
    for c in mock_customers:
        pred = mock_predictions.get(c['id'])
        if pred:
            c_copy = c.copy()
            c_copy.update(pred)
            customers_with_scores.append(c_copy)
            
    # Sort descending
    customers_with_scores.sort(key=lambda x: x.get('risk_score', 0), reverse=True)
    return customers_with_scores

@router.post("/customers/{customer_id}/contact")
async def log_contact(customer_id: str, note: str, outcome: str):
    log_entry = {
        "customer_id": customer_id,
        "note": note,
        "outcome": outcome,
        "contacted_at": pd.Timestamp.now().isoformat()
    }
    mock_contact_logs.append(log_entry)
    return {"message": "Contact logged successfully", "log": log_entry}
