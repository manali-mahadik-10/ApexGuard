import pandas as pd
import json

print("Analyzing real transaction patterns...")

# Load only needed columns to save RAM
cols = ['TransactionAmt', 'isFraud', 'ProductCD', 'card4']
df = pd.read_csv('data/train_transaction.csv', usecols=cols)

fraud = df[df['isFraud'] == 1]
legit = df[df['isFraud'] == 0]

patterns = {
    "legitimate": {
        "amount_mean": float(legit['TransactionAmt'].mean()),
        "amount_median": float(legit['TransactionAmt'].median()),
        "amount_75th": float(legit['TransactionAmt'].quantile(0.75))
    },
    "fraudulent": {
        "amount_mean": float(fraud['TransactionAmt'].mean()),
        "amount_median": float(fraud['TransactionAmt'].median()),
        "amount_75th": float(fraud['TransactionAmt'].quantile(0.75))
    },
    "product_types": {},
    "card_types": {}
}

if 'ProductCD' in df.columns:
    for prod, group in df.groupby('ProductCD')['isFraud']:
        patterns['product_types'][str(prod)] = {
            "fraud_rate": round(float(group.mean() * 100), 2),
            "count": int(len(group))
        }

if 'card4' in df.columns:
    for card, group in df.groupby('card4')['isFraud']:
        patterns['card_types'][str(card)] = {
            "fraud_rate": round(float(group.mean() * 100), 2),
            "count": int(len(group))
        }

patterns['metadata'] = {
    "source": "IEEE-CIS Fraud Detection Dataset",
    "total_analyzed": int(len(df)),
    "fraud_rate_real": round(float(df['isFraud'].mean() * 100), 2)
}

with open('transaction_patterns.json', 'w') as f:
    json.dump(patterns, f, indent=2)

print("✅ Real transaction patterns saved!")
print(f"Legit average: ${patterns['legitimate']['amount_mean']:.2f}")
print(f"Fraud average: ${patterns['fraudulent']['amount_mean']:.2f}")
print(f"Real fraud rate: {patterns['metadata']['fraud_rate_real']:.2f}%")