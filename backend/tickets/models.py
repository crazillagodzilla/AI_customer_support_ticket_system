from django.db import models

# Create your models here.
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    ROLE_CHOICES = [
        ("USER", "User"),
        ("AGENT", "Agent"),
        ("ADMIN", "Admin"),
    ]

    role = models.CharField(max_length=10, choices=ROLE_CHOICES)

class Ticket(models.Model):
    CATEGORY_CHOICES = [
    ("BILLING", "Billing"),
    ("TECHNICAL", "Technical"),
    ("ACCOUNT", "Account"),
    ("FEATURE_REQUEST", "Feature Request"),
    ]

    PRIORITY_CHOICES = [
        ("LOW", "Low"),
        ("MEDIUM", "Medium"),
        ("HIGH", "High"),
        ("CRITICAL", "Critical"),
    ]

    STATUS_CHOICES = [
        ("OPEN", "Open"),
        ("IN_PROGRESS", "In Progress"),
        ("WAITING_FOR_CUSTOMER", "Waiting For Customer"),
        ("RESOLVED", "Resolved"),
        ("CLOSED", "Closed"),
    ]

    title = models.CharField(max_length=255)
    description = models.TextField()

    status = models.CharField(
        max_length=30,
        choices=STATUS_CHOICES,
        default="OPEN"
    )

    created_by = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="created_tickets"
    )

    assigned_agent = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="assigned_tickets"
    )

    category = models.CharField(
    max_length=30,
    choices=CATEGORY_CHOICES,
    blank=True
    )

    priority = models.CharField(
        max_length=20,
        choices=PRIORITY_CHOICES,
        blank=True
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

class Message(models.Model):

    ticket = models.ForeignKey(
        Ticket,
        on_delete=models.CASCADE,
        related_name="messages"
    )

    sender = models.ForeignKey(
        User,
        on_delete=models.CASCADE
    )

    message = models.TextField()

    created_at = models.DateTimeField(auto_now_add=True)

class AgentSkill(models.Model):

    agent = models.ForeignKey(
        User,
        on_delete=models.CASCADE
    )

    skill_name = models.CharField(max_length=100)