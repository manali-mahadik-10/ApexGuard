import pandas as pd
import json

print("Loading dataset...")
df = pd.read_csv('data/train_transaction.csv')
fraud_cases = df[df['isFraud'] == 1].copy()
print(f"Found {len(fraud_cases):,} real fraud cases")

replay_data = []

if 'card1' in fraud_cases.columns:
    card_counts = fraud_cases['card1'].value_counts()
    multi_fraud_cards = card_counts[card_counts >= 3].index.tolist()
    print(f"Found {len(multi_fraud_cards)} cards with 3+ fraud transactions")

    if len(multi_fraud_cards) > 0:
        example_card = multi_fraud_cards[0]
        replay_txns = fraud_cases[fraud_cases['card1'] == example_card].head(3)
        for i, (_, row) in enumerate(replay_txns.iterrows()):
            replay_data.append({
                "transaction_number": i + 1,
                "transaction_id": f"TXN{int(row.get('TransactionID', i+1)):08d}",
                "amount": float(row['TransactionAmt']),
                "amount_display": f"₹{float(row['TransactionAmt']):,.0f}",
                "card_type": str(row.get('card4', 'Unknown')),
                "product_type": str(row.get('ProductCD', 'Unknown')),
                "is_fraud": True,
                "fraud_confirmed": "YES - Real fraud case from IEEE-CIS dataset",
                "data_source": "IEEE-CIS Fraud Detection Dataset, Kaggle"
            })
    else:
        top_frauds = fraud_cases.nlargest(3, 'TransactionAmt')
        for i, (_, row) in enumerate(top_frauds.iterrows()):
            replay_data.append({
                "transaction_number": i + 1,
                "transaction_id": f"TXN{int(row.get('TransactionID', i+1)):08d}",
                "amount": float(row['TransactionAmt']),
                "amount_display": f"₹{float(row['TransactionAmt']):,.0f}",
                "is_fraud": True,
                "fraud_confirmed": "YES - Real fraud case from IEEE-CIS dataset",
                "data_source": "IEEE-CIS Fraud Detection Dataset, Kaggle"
            })

stats = {
    "total_fraud_cases": int(len(fraud_cases)),
    "average_fraud_amount": float(fraud_cases['TransactionAmt'].mean()),
    "max_fraud_amount": float(fraud_cases['TransactionAmt'].max()),
    "min_fraud_amount": float(fraud_cases['TransactionAmt'].min()),
    "median_fraud_amount": float(fraud_cases['TransactionAmt'].median()),
    "replay_transactions": replay_data,
    "data_source": "IEEE-CIS Fraud Detection Dataset - Kaggle",
    "note": "These are REAL fraud transactions from a real dataset"
}

with open('real_replay_data.json', 'w') as f:
    json.dump(stats, f, indent=2)

print(f"\n✅ Real replay data saved!")
print(f"Average real fraud amount: ${stats['average_fraud_amount']:.2f}")
print(f"Max real fraud amount: ${stats['max_fraud_amount']:.2f}")
print(f"Replay transactions extracted: {len(replay_data)}")
for t in replay_data:
    print(f"  Transaction {t['transaction_number']}: {t['amount_display']} - Fraud: {t['is_fraud']}")