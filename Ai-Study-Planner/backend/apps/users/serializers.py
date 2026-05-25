from rest_framework import serializers
from .models import User

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'password', 'streak_days', 'last_study_date', 'total_study_minutes']
        extra_kwargs = {
            'password': {'write_only': True},
            'email': {'required': False, 'allow_blank': True, 'allow_null': True}
        }

    def create(self, validated_data):
        # If email is not provided, set a default dummy email to avoid NULL issues
        if not validated_data.get('email'):
            validated_data['email'] = f"{validated_data['username']}@example.com"
        user = User.objects.create_user(**validated_data)
        return user