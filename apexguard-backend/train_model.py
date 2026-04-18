import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import classification_report, roc_auc_score
import shap
import pickle
import os

print("🔄 Loading IEEE-CIS dataset...")
df = pd.read_csv('data/train_transaction.csv')
print(f"✅ Dataset loaded: {len(df):,} transactions")
print(f"📊 Fraud rate: {df['isFraud'].mean()*100:.2f}%")

# Best features for fraud detection
FEATURES = [
    'TransactionAmt',
    'card1', 'card2', 'card3', 'card5',
    'addr1', 'addr2',
    'dist1',
    'C1', 'C2', 'C4', 'C5', 'C6', 'C7',
    'C8', 'C9', 'C10', 'C11', 'C12', 'C13', 'C14',
    'V95', 'V96', 'V97',
    'V126', 'V127', 'V128',
    'V307', 'V308', 'V309', 'V310',
]

# Only keep features that exist in the dataset
FEATURES = [f for f in FEATURES if f in df.columns]
print(f"✅ Using {len(FEATURES)} features")

# Encode categorical columns
print("🔄 Encoding features...")
for col in df[FEATURES].select_dtypes(include='object').columns:
    le = LabelEncoder()
    df[col] = le.fit_transform(df[col].astype(str))

X = df[FEATURES].fillna(-999)
y = df['isFraud']

print(f"🔄 Splitting dataset...")
X_train, X_test, y_train, y_test = train_test_split(
    X, y,
    test_size=0.2,
    random_state=42,
    stratify=y
)
print(f"✅ Train: {len(X_train):,} | Test: {len(X_test):,}")

print("🔄 Training Random Forest model (this takes 3-5 mins)...")
model = RandomForestClassifier(
    n_estimators=100,
    max_depth=12,
    min_samples_split=20,
    class_weight='balanced',
    random_state=42,
    n_jobs=-1,
    verbose=1
)
model.fit(X_train, y_train)
print("✅ Model trained!")

# Evaluate
y_pred_proba = model.predict_proba(X_test)[:, 1]
y_pred = (y_pred_proba > 0.5).astype(int)
auc = roc_auc_score(y_test, y_pred_proba)
print(f"\n📊 MODEL PERFORMANCE:")
print(f"   AUC-ROC Score: {auc:.4f}")
print(classification_report(y_test, y_pred, target_names=['Legitimate', 'Fraud']))

# Save model
os.makedirs('model', exist_ok=True)
pickle.dump(model, open('model/fraud_model.pkl', 'wb'))
pickle.dump(FEATURES, open('model/features.pkl', 'wb'))
print("✅ Model saved to model/fraud_model.pkl")

# Build SHAP explainer on a sample
print("🔄 Building SHAP explainer (this takes 2-3 mins)...")
sample = X_train.sample(500, random_state=42)
explainer = shap.TreeExplainer(model)
pickle.dump(explainer, open('model/shap_explainer.pkl', 'wb'))
print("✅ SHAP explainer saved!")

print("\n🎉 TRAINING COMPLETE! ApexGuard ML engine is ready.")
print(f"   Model accuracy on real IEEE-CIS data: AUC = {auc:.4f}")
print("   Now restart your Flask server to use the real model.")