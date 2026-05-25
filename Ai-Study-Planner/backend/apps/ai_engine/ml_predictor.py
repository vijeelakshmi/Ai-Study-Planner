import pandas as pd
from sklearn.linear_model import LinearRegression
from apps.core.models import Score, StudySession

def predict_score(user, subject_name):
    scores = Score.objects.filter(user=user, subject__name=subject_name).order_by('date')
    if scores.count() < 2:
        return 65
    df = pd.DataFrame(list(scores.values('date', 'value')))
    df['days'] = (df['date'] - df['date'].min()).dt.days
    X = df[['days']].values
    y = df['value'].values
    model = LinearRegression()
    model.fit(X, y)
    future_days = (pd.Timestamp.today() - df['date'].min()).days + 7
    pred = model.predict([[future_days]])[0]
    return max(0, min(100, int(pred)))

def recommend_topic(user):
    from django.db.models import Avg
    weakest = Score.objects.filter(user=user).values('subject__name').annotate(avg=Avg('value')).order_by('avg').first()
    if weakest:
        return weakest['subject__name']
    return "Mathematics"