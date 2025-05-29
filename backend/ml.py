def calculate_risk(data_type, source, severity):
    base_score = {
        'Low': 1,
        'Medium': 2,
        'High': 3,
        'Critical': 5
    }.get(severity, 1)

    if 'darkweb' in source.lower():
        base_score += 2
    if data_type == 'email':
        base_score += 1
    return min(base_score, 10)