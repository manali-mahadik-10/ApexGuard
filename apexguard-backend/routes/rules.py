from flask import Blueprint, jsonify

rules_bp = Blueprint('rules', __name__)

RULES = [
    {
        'id': 'R001',
        'name': 'Impossible Velocity',
        'description': '3+ transactions within 60 seconds',
        'severity': 'CRITICAL',
        'score_addition': 45,
        'cert_in_ref': 'CERT-In Advisory CI-2024-047',
        'condition': lambda d: d.get('txn_count_60s', 0) >= 3
    },
    {
        'id': 'R002',
        'name': 'New Beneficiary Late Night',
        'description': 'New beneficiary added after 10PM',
        'severity': 'HIGH',
        'score_addition': 35,
        'cert_in_ref': 'CERT-In Advisory CI-2024-089',
        'condition': lambda d: d.get('beneficiary_age_mins', 999) < 10 and d.get('hour', 12) >= 22
    },
    {
        'id': 'R003',
        'name': 'Geographic Impossibility',
        'description': 'Transaction location jumped cities within 30 minutes',
        'severity': 'HIGH',
        'score_addition': 40,
        'cert_in_ref': 'CERT-In Advisory CI-2024-112',
        'condition': lambda d: d.get('location_jump', False) == True
    },
    {
        'id': 'R004',
        'name': 'New Device High Value',
        'description': 'First-time device with transaction above ₹10,000',
        'severity': 'MEDIUM',
        'score_addition': 30,
        'cert_in_ref': 'CERT-In Advisory CI-2024-156',
        'condition': lambda d: d.get('new_device', False) and d.get('amount', 0) > 10000
    },
    {
        'id': 'R005',
        'name': 'Escalating Pattern',
        'description': 'Transaction amount is 3x above your 30-day average',
        'severity': 'HIGH',
        'score_addition': 25,
        'cert_in_ref': 'CERT-In Advisory CI-2024-203',
        'condition': lambda d: d.get('amount', 0) > d.get('avg_amount_30d', 1) * 3
    }
]

def check_rules(data, base_score):
    triggered = []
    for rule in RULES:
        if rule['condition'](data):
            triggered.append({
                'rule_id': rule['id'],
                'name': rule['name'],
                'description': rule['description'],
                'severity': rule['severity'],
                'score_addition': rule['score_addition'],
                'cert_in_ref': rule['cert_in_ref']
            })
    return triggered

@rules_bp.route('/all', methods=['GET'])
def get_all_rules():
    return jsonify([
        {k: v for k, v in rule.items() if k != 'condition'}
        for rule in RULES
    ])