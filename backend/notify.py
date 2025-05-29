from .models import MonitoredData
from .ml import calculate_risk

def simulate_breach_check():
    breaches = [
        {'source': 'DarkWebLeak', 'value': 'user@example.com', 'severity': 'Critical'}
    ]
    results = []
    for breach in breaches:
        for md in MonitoredData.objects.all():
            if md.value == breach['value']:
                score = calculate_risk(md.data_type, breach['source'], breach['severity'])
                results.append({
                    'user': md.user.username,
                    'type': md.data_type,
                    'value': md.value,
                    'source': breach['source'],
                    'severity': breach['severity'],
                    'risk_score': score
                })
    return results