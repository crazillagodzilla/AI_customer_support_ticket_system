from django.shortcuts import render
from .services.ai_classifier import classify_ticket
# Create your views here.
from rest_framework import viewsets,generics
from .models import User, Ticket, Message, AgentSkill
from .serializers import (
    UserSerializer,
    TicketSerializer,
    MessageSerializer,
    AgentSkillSerializer,
    TicketDetailSerializer,
    CustomTokenObtainPairSerializer
)
from rest_framework.permissions import IsAuthenticated
from .serializers import RegisterSerializer
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework import status
from .permissions import IsAdmin
from django.db.models import Q
from django.db.models import Count
from rest_framework_simplejwt.views import (
    TokenObtainPairView
)
ALLOWED_TRANSITIONS = {
    "OPEN": ["IN_PROGRESS"],
    "IN_PROGRESS": ["WAITING_FOR_CUSTOMER", "RESOLVED"],
    "WAITING_FOR_CUSTOMER": ["IN_PROGRESS", "RESOLVED"],
    "RESOLVED": ["CLOSED"],
    "CLOSED": []
}

class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer


class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer


class TicketViewSet(viewsets.ModelViewSet):
    def get_serializer_class(self):
        if self.action == "retrieve":
            return TicketDetailSerializer

        return TicketSerializer
    
    def get_queryset(self):
        user = self.request.user

        if user.role == "ADMIN":
            queryset = Ticket.objects.all()

        elif user.role == "AGENT":
            queryset = Ticket.objects.filter(
                assigned_agent=user
            )

        else:
            queryset = Ticket.objects.filter(
                created_by=user
            )

        status = self.request.query_params.get("status")
        priority = self.request.query_params.get("priority")
        category = self.request.query_params.get("category")
        search = self.request.query_params.get("search")

        if status:
            queryset = queryset.filter(status=status)

        if priority:
            queryset = queryset.filter(priority=priority)

        if category:
            queryset = queryset.filter(category=category)

        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) |
                Q(description__icontains=search)
            )

        return queryset
        
    def perform_create(self, serializer):
        title = serializer.validated_data["title"]
        description = serializer.validated_data["description"]

        prediction = classify_ticket(title, description)

        serializer.save(
            created_by=self.request.user,
            category=prediction["category"],
            priority=prediction["priority"]
        )
    
    @action(detail=True, methods=['post'])
    def assign(self, request, pk=None):
        if request.user.role != "ADMIN":
            return Response(
                {"error": "Only admins can assign tickets"},
                status=status.HTTP_403_FORBIDDEN
            )
        ticket = self.get_object()

        agent_id = request.data.get("agent_id")

        if not agent_id:
            return Response(
                {"error": "agent_id is required"},
                status=status.HTTP_400_BAD_REQUEST
            )

        ticket.assigned_agent_id = agent_id
        ticket.status = "IN_PROGRESS"
        ticket.save()

        return Response({"message": "Ticket assigned successfully"})
    
    @action(detail=True, methods=["post"])
    def change_status(self, request, pk=None):
        if request.user.role not in ["ADMIN", "AGENT"]:
            return Response(
                {"error": "Not allowed"},
                status=status.HTTP_403_FORBIDDEN
            )
        ticket = self.get_object()

        new_status = request.data.get("status")

        allowed = ALLOWED_TRANSITIONS.get(
            ticket.status,
            []
        )

        if new_status not in allowed:
            return Response(
                {"error": "Invalid status transition"},
                status=status.HTTP_400_BAD_REQUEST
            )

        ticket.status = new_status
        ticket.save()

        return Response(
            {"message": "Status updated"}
        )
    
    serializer_class = TicketSerializer
    permission_classes = [IsAuthenticated]

    @action(detail=False, methods=["get"])
    def open_queue(self, request):

        if request.user.role != "ADMIN":
            return Response(
                {"error": "Only admins can view open queue"},
                status=status.HTTP_403_FORBIDDEN
            )

        tickets = Ticket.objects.filter(
            status="OPEN",
            assigned_agent__isnull=True
        )

        serializer = self.get_serializer(
            tickets,
            many=True
        )
        return Response(serializer.data)
    
    @action(detail=False, methods=["get"])
    def dashboard(self, request):

        if request.user.role != "ADMIN":
            return Response(
                {"error": "Only admins can view dashboard"},
                status=403
            )

        data = {
            "open": Ticket.objects.filter(status="OPEN").count(),
            "in_progress": Ticket.objects.filter(status="IN_PROGRESS").count(),
            "waiting_for_customer": Ticket.objects.filter(
                status="WAITING_FOR_CUSTOMER"
            ).count(),
            "resolved": Ticket.objects.filter(status="RESOLVED").count(),
            "closed": Ticket.objects.filter(status="CLOSED").count(),
        }

        return Response(data)
    
    @action(detail=False, methods=["get"])
    def workload(self, request):

        if request.user.role != "ADMIN":
            return Response(
                {"error": "Only admins can view workload"},
                status=403
            )

        data = User.objects.filter(
            role="AGENT"
        ).annotate(
            assigned_count=Count("assigned_tickets")
        ).values(
            "id",
            "username",
            "assigned_count"
        )

        return Response(data)


class MessageViewSet(viewsets.ModelViewSet):
    def get_queryset(self):
        user = self.request.user

        if user.role == "ADMIN":
            return Message.objects.all()

        if user.role == "AGENT":
            return Message.objects.filter(
                ticket__assigned_agent=user
            )

        return Message.objects.filter(
            ticket__created_by=user
        )
    
    def perform_create(self, serializer):
        serializer.save(sender=self.request.user)

    serializer_class = MessageSerializer
    permission_classes = [IsAuthenticated]


class AgentSkillViewSet(viewsets.ModelViewSet):
    queryset = AgentSkill.objects.all()
    serializer_class = AgentSkillSerializer
    permission_classes = [IsAuthenticated,IsAdmin]

class CustomTokenObtainPairView(
    TokenObtainPairView
):
    serializer_class = (
        CustomTokenObtainPairSerializer
    )