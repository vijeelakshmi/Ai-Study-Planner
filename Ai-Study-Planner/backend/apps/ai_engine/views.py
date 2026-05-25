from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .planner import generate_weekly_plan, auto_reschedule_missed
from .ml_predictor import predict_score, recommend_topic
from .chat import get_ai_reply

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def generate_plan(request):
    daily_hours = request.data.get('daily_hours', 4)
    plan = generate_weekly_plan(request.user, daily_hours)
    return Response({'message': f'Generated {len(plan)} tasks', 'tasks': len(plan)})

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def reschedule(request):
    count = auto_reschedule_missed(request.user)
    return Response({'message': f'Rescheduled {count} missed tasks'})

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def predict_score_view(request, subject_name):
    pred = predict_score(request.user, subject_name)
    return Response({'predicted_score': pred})

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def recommend_topic_view(request):
    topic = recommend_topic(request.user)
    return Response({'recommended_topic': topic})

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def chat_view(request):
    user_message = request.data.get('message', '')
    reply = get_ai_reply(request.user, user_message)
    return Response({'reply': reply})