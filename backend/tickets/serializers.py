from rest_framework import serializers
from .models import User, Ticket, Message, AgentSkill

from django.contrib.auth import get_user_model

User = get_user_model()
from rest_framework_simplejwt.serializers import (
    TokenObtainPairSerializer
)



class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = [
            "username",
            "email",
            "password",
            "role"
        ]

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data["username"],
            email=validated_data["email"],
            password=validated_data["password"],
            role=validated_data["role"]
        )
        return user

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = [
            'id',
            'username',
            'email',
            'role'
        ]


class TicketSerializer(serializers.ModelSerializer):
    class Meta:
        model = Ticket
        fields = '__all__'
        read_only_fields = ['created_by']
        


class MessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Message
        fields = '__all__'
        read_only_fields = ['sender']

class TicketDetailSerializer(serializers.ModelSerializer):
    messages = MessageSerializer(
        many=True,
        read_only=True
    )

    class Meta:
        model = Ticket
        fields = "__all__"

class AgentSkillSerializer(serializers.ModelSerializer):
    class Meta:
        model = AgentSkill
        fields = '__all__'

class CustomTokenObtainPairSerializer(
    TokenObtainPairSerializer
):
    def validate(self, attrs):
        data = super().validate(attrs)

        data["user"] = UserSerializer(
            self.user
        ).data

        return data