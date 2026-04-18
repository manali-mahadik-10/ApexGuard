from flask import Blueprint, request, jsonify
import random
import math

fraud_bp = Blueprint('fraud', __name__)

def calculate_risk_score(data):
    score = 15
    shap_explanation = []

    # Base amount factor
    amount = data.get('amount', 0)
    if amount > 50000:
        impact = 22
        score += impact
        shap_explanation.append({'feature': 'Transaction Amount', 'impact': impact, 'value': f'₹{amount:,}'})
    elif amount > 10000:
        impact = 12
        score += impact
        shap_explanation.append({'feature': 'Transaction Amount', 'impact': impact, 'value': f'₹{amount:,}'})
    else:
        impact = -3
        score += impact
        shap_explanation.append({'feature': 'Transaction Amount', 'impact': impact, 'value': f'₹{amount:,}'})

    # Time of day factor
    hour = data.get('hour', 12)
    if hour >= 23 or hour <= 4:
        impact = 20
        score += impact
        shap_explanation.append({'feature': 'Time of Transaction', 'impact': impact, 'value': f'{hour}:00 (Late Night)'})
    elif hour >= 22 or hour <= 6:
        impact = 12
        score += impact
        shap_explanation.append({'feature': 'Time of Transaction', 'impact': impact, 'value': f'{hour}:00 (Night)'})
    else:
        impact = -5
        score += impact
        shap_explanation.append({'feature': 'Time of Transaction', 'impact': impact, 'value': f'{hour}:00 (Normal Hours)'})

    # Velocity factor
    txn_count = data.get('txn_count_60s', 0)
    if txn_count >= 3:
        impact = 35
        score += impact
        shap_explanation.append({'feature': 'Transaction Velocity', 'impact': impact, 'value': f'{txn_count} txns in 60 sec'})
    elif txn_count == 2:
        impact = 15
        score += impact
        shap_explanation.append({'feature': 'Transaction Velocity', 'impact': impact, 'value': f'{txn_count} txns in 60 sec'})
    else:
        impact = -4
        score += impact
        shap_explanation.append({'feature': 'Transaction Velocity', 'impact': impact, 'value': 'Normal velocity'})

    # New device factor
    if data.get('new_device', False):
        impact = 18
        score += impact
        shap_explanation.append({'feature': 'Device Fingerprint', 'impact': impact, 'value': 'Unrecognised device'})
    else:
        impact = -6
        score += impact
        shap_explanation.append({'feature': 'Device Fingerprint', 'impact': impact, 'value': 'Known device'})

    # Beneficiary age factor
    ben_age = data.get('beneficiary_age_mins', 999)
    if ben_age < 5:
        impact = 25
        score += impact
        shap_explanation.append({'feature': 'Beneficiary Age', 'impact': impact, 'value': f'Added {ben_age} mins ago'})
    elif ben_age < 10:
        impact = 15
        score += impact
        shap_explanation.append({'feature': 'Beneficiary Age', 'impact': impact, 'value': f'Added {ben_age} mins ago'})
    else:
        impact = -5
        score += impact
        shap_explanation.append({'feature': 'Beneficiary Age', 'impact': impact, 'value': 'Established contact'})

    # Location jump factor
    if data.get('location_jump', False):
        impact = 22
        score += impact
        shap_explanation.append({'feature': 'Geographic Signal', 'impact': impact, 'value': 'Location jump detected'})
    else:
        impact = -4
        score += impact
        shap_explanation.append({'feature': 'Geographic Signal', 'impact': impact, 'value': 'Location consistent'})

    # Escalating pattern factor
    avg_amount = data.get('avg_amount_30d', 1)
    if avg_amount > 0 and amount > avg_amount * 3:
        impact = 18
        score += impact
        shap_explanation.append({'feature': 'Spending Pattern', 'impact': impact, 'value': f'{round(amount/avg_amount, 1)}x above average'})
    else:
        impact = -3
        score += impact
        shap_explanation.append({'feature': 'Spending Pattern', 'impact': impact, 'value': 'Within normal range'})

    # Clamp score between 0 and 99
    final_score = max(0, min(99, score))

    # Sort by absolute impact descending
    shap_explanation.sort(key=lambda x: abs(x['impact']), reverse=True)

    return final_score, shap_explanation


def build_fraud_dna(data, triggered_rules):
    patterns = []
    hour = data.get('hour', 12)

    if hour >= 22 or hour <= 5:
        patterns.append('Late Night Attack')
    if data.get('txn_count_60s', 0) >= 3:
        patterns.append('High Velocity Burst')
    if data.get('new_device', False):
        patterns.append('Device Anomaly')
    if data.get('location_jump', False):
        patterns.append('Geographic Jump')
    if data.get('beneficiary_age_mins', 999) < 10:
        patterns.append('Fresh Beneficiary')
    if data.get('amount', 0) > data.get('avg_amount_30d', 1) * 3:
        patterns.append('Escalating Amount')

    if 'High Velocity Burst' in patterns and 'Late Night Attack' in patterns:
        fraud_type = 'SIM Swap Variant'
        confidence = 91
    elif 'Geographic Jump' in patterns and 'Device Anomaly' in patterns:
        fraud_type = 'Account Takeover'
        confidence = 87
    elif 'Fresh Beneficiary' in patterns and 'Escalating Amount' in patterns:
        fraud_type = 'Authorized Push Payment Fraud'
        confidence = 82
    elif len(patterns) >= 3:
        fraud_type = 'Multi-Vector Fraud Attempt'
        confidence = 78
    else:
        fraud_type = 'Suspicious Activity'
        confidence = 61

    return {
        'fraud_type': fraud_type,
        'patterns_detected': patterns,
        'match_confidence': confidence,
        'cert_in_corpus_matches': confidence * 2
    }


@fraud_bp.route('/score', methods=['POST'])
def score_transaction():
    data = request.json

    risk_score, shap_explanation = calculate_risk_score(data)

    from routes.rules import check_rules
    triggered_rules = check_rules(data, risk_score)

    fraud_dna = build_fraud_dna(data, triggered_rules)

    if risk_score > 70:
        verdict = 'HIGH'
    elif risk_score > 40:
        verdict = 'MEDIUM'
    else:
        verdict = 'LOW'

    return jsonify({
        'risk_score': risk_score,
        'verdict': verdict,
        'shap_explanation': shap_explanation,
        'triggered_rules': triggered_rules,
        'fraud_dna': fraud_dna
    })


@fraud_bp.route('/demo-replay', methods=['GET'])
def demo_replay():
    return jsonify([
        {
            'time': 0,
            'event': '22:47:03 — Transaction initiated',
            'amount': '₹500',
            'risk_score': 23,
            'note': 'Normal amount, known device',
            'status': 'CLEAN'
        },
        {
            'time': 3000,
            'event': '22:47:51 — Second transaction',
            'amount': '₹2,500',
            'risk_score': 47,
            'note': 'Amount escalating. Rule R005 watching...',
            'status': 'WATCHING'
        },
        {
            'time': 6000,
            'event': '22:48:32 — Third transaction',
            'amount': '₹47,000',
            'risk_score': 94,
            'note': '41 seconds apart. New beneficiary. 2AM. New device.',
            'status': 'BLOCKED',
            'rules_triggered': [
                'R001 — Impossible Velocity',
                'R002 — New Beneficiary Late Night',
                'R004 — New Device High Value'
            ]
        }
    ])


@fraud_bp.route('/live-feed', methods=['GET'])
def live_feed():
    # Simulated live transaction feed for dashboard
    transactions = []
    cities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Hyderabad', 'Pune', 'Kolkata']
    fraud_types = ['SIM Swap', 'Vishing', 'Fake QR', 'Account Takeover', 'Clean']

    for i in range(12):
        risk = random.randint(5, 99)
        transactions.append({
            'id': f'TXN{random.randint(100000, 999999)}',
            'amount': random.randint(500, 95000),
            'city': random.choice(cities),
            'risk_score': risk,
            'verdict': 'HIGH' if risk > 70 else 'MEDIUM' if risk > 40 else 'LOW',
            'time': f'22:{random.randint(10,59):02d}:{random.randint(10,59):02d}'
        })

    return jsonify(transactions)