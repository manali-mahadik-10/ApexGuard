from flask import Flask
from flask_cors import CORS
from routes.fraud import fraud_bp
from routes.rules import rules_bp

app = Flask(__name__)
CORS(app)

app.register_blueprint(fraud_bp, url_prefix='/api/fraud')
app.register_blueprint(rules_bp, url_prefix='/api/rules')

@app.route('/health')
def health():
    return {'status': 'ApexGuard is LIVE ⚡', 'version': '1.0'}

if __name__ == '__main__':
    app.run(debug=True, port=5000)