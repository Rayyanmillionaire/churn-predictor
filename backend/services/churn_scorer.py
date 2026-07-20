import pandas as pd
from datetime import datetime
import numpy as np

def calculate_risk_score(customer_data: dict) -> dict:
    """
    Heuristic scoring logic to predict churn risk.
    """
    today = datetime.now()
    
    # Extract features
    last_visit = customer_data.get('last_visit_date')
    last_payment = customer_data.get('last_payment_date')
    join_date = customer_data.get('join_date')
    
    # Handle missing dates (assume they just joined or never visited)
    if not last_visit:
        last_visit = join_date if join_date else today
    if not last_payment:
        last_payment = join_date if join_date else today
        
    if isinstance(last_visit, str):
        last_visit = pd.to_datetime(last_visit)
    if isinstance(last_payment, str):
        last_payment = pd.to_datetime(last_payment)
    if isinstance(join_date, str):
        join_date = pd.to_datetime(join_date)
        
    days_since_visit = (today - last_visit).days if last_visit else 0
    days_since_payment = (today - last_payment).days if last_payment else 0
    tenure_days = (today - join_date).days if join_date else 0
    
    # Feature 1: Days since last visit (weight: 40%)
    # Risk increases sharply after 14 days, caps at 30 days
    visit_risk = min(max((days_since_visit - 7) / 23.0 * 100, 0), 100)
    
    # Feature 2: Days since last payment (weight: 40%)
    # Risk increases after 30 days (assuming monthly billing)
    payment_risk = min(max((days_since_payment - 30) / 30.0 * 100, 0), 100)
    
    # Feature 3: Tenure (weight: 20%)
    # Newer customers are higher risk, established are lower risk
    tenure_risk = max(100 - (tenure_days / 180.0 * 100), 0)
    
    # Calculate weighted score
    risk_score = (visit_risk * 0.4) + (payment_risk * 0.4) + (tenure_risk * 0.2)
    risk_score = int(round(risk_score))
    
    # Determine risk level
    if risk_score < 40:
        risk_level = "Low"
    elif risk_score <= 70:
        risk_level = "Medium"
    else:
        risk_level = "High"
        
    return {
        "risk_score": risk_score,
        "risk_level": risk_level
    }
