import pandas as pd
import numpy as np
import json

print("Loading dataset for Fraud DNA analysis...")
df = pd.read_csv('data/train_transaction.csv')
fraud = df[df['isFraud'] == 1]
total = len(df)
print(f"Analyzing {len(fraud):,} real fraud cases...")

results = {}

if 'C1' in df.columns:
    c1 = df['C1'].values
    is_fraud = df['isFraud'].values
    high_mask = c1 > 3
    confidence = float(is_fraud[high_mask].mean() * 100)
    results['high_velocity_confidence'] = round(confidence, 1)
    print(f"High Velocity confidence: {confidence:.1f}%")
    del c1, is_fraud, high_mask

amt = df['TransactionAmt'].values
is_fraud = df['isFraud'].values
amount_75th = float(fraud['TransactionAmt'].quantile(0.75))
high_mask = amt > amount_75th
confidence = float(is_fraud[high_mask].mean() * 100)
results['high_amount_confidence'] = round(confidence, 1)
print(f"High Amount confidence: {confidence:.1f}%")
del amt, is_fraud, high_mask

if 'C1' in df.columns:
    c1 = df['C1'].values
    amt = df['TransactionAmt'].values
    is_fraud = df['isFraud'].values
    combined_mask = (c1 > 3) & (amt > amount_75th)
    confidence = float(is_fraud[combined_mask].mean() * 100)
    results['combined_velocity_amount_confidence'] = round(confidence, 1)
    print(f"Combined confidence: {confidence:.1f}%")
    del c1, amt, is_fraud, combined_mask

results['fraud_dna_types'] = {
    "SIM_Swap": {
        "confidence": results.get('combined_velocity_amount_confidence', 0),
        "basis": "IEEE-CIS velocity + amount combined pattern"
    },
    "Account_Takeover": {
        "confidence": results.get('high_velocity_confidence', 0),
        "basis": "IEEE-CIS C1 velocity column analysis"
    },
    "Authorized_Push": {
        "confidence": results.get('high_amount_confidence', 0),
        "basis": "IEEE-CIS TransactionAmt column analysis"
    }
}
results['metadata'] = {
    "total_fraud_cases_analyzed": int(len(fraud)),
    "total_transactions": int(total),
    "dataset": "IEEE-CIS Fraud Detection Dataset"
}

with open('fraud_dna_confidences.json', 'w') as f:
    json.dump(results, f, indent=2)

print("\n✅ REAL Fraud DNA confidences saved to fraud_dna_confidences.json")