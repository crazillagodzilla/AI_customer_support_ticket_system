from rest_framework.routers import DefaultRouter
from .views import (
    UserViewSet,
    TicketViewSet,
    MessageViewSet,
    AgentSkillViewSet,
    CustomTokenObtainPairView
)
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)
from django.urls import path
from .views import RegisterView
router = DefaultRouter()

router.register(r'users', UserViewSet)
router.register(r'tickets', TicketViewSet,basename='ticket')
router.register(r'messages', MessageViewSet, basename='message')
router.register(r'skills', AgentSkillViewSet)

urlpatterns = router.urls
urlpatterns += [
    path("register/", RegisterView.as_view()),
    path("login/", CustomTokenObtainPairView.as_view()),
    path("token/refresh/", TokenRefreshView.as_view()),
]