import pandas as pd
import json

print("Extracting demo transactions...")

cols = ['TransactionID', 'TransactionAmt', 'isFraud', 'ProductCD', 'card4', 'card6']
available = []
df_check = pd.read_csv('data/train_transaction.csv', nrows=1)
for c in cols:
    if c in df_check.columns:
        available.append(c)

df = pd.read_csv('data/train_transaction.csv', usecols=available)

fraud = df[df['isFraud'] == 1].head(10)
legit = df[df['isFraud'] == 0].head(10)

demo = []

for i, (_, row) in enumerate(fraud.iterrows()):
    demo.append({
        "id": f"TXN{int(row.get('TransactionID', i+1)):08d}",
        "amount": float(row['TransactionAmt']),
        "amount_display": f"₹{float(row['TransactionAmt']):,.2f}",
        "is_fraud": True,
        "label": "FRAUD",
        "product": str(row.get('ProductCD', 'N/A')),
        "card_type": str(row.get('card4', 'N/A')),
        "source": "IEEE-CIS real fraud case"
    })

for i, (_, row) in enumerate(legit.iterrows()):
    demo.append({
        "id": f"TXN{int(row.get('TransactionID', i+1)):08d}",
        "amount": float(row['TransactionAmt']),
        "amount_display": f"₹{float(row['TransactionAmt']):,.2f}",
        "is_fraud": False,
        "label": "LEGITIMATE",
        "product": str(row.get('ProductCD', 'N/A')),
        "card_type": str(row.get('card4', 'N/A')),
        "source": "IEEE-CIS real legitimate transaction"
    })

output = {
    "demo_transactions": demo,
    "stats": {
        "fraud_samples": len(fraud),
        "legit_samples": len(legit),
        "source": "IEEE-CIS Fraud Detection Dataset"
    }
}

with open('demo_transactions.json', 'w') as f:
    json.dump(output, f, indent=2)

print(f"✅ Demo transactions saved! {len(fraud)} fraud + {len(legit)} legit samples")
for t in demo[:5]:
    print(f"  {t['id']}: {t['amount_display']} — {t['label']}")