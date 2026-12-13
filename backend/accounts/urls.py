from django.urls import path
from rest_framework.authtoken.views import obtain_auth_token
from .views import MeView, RegisterView, StaffListView
urlpatterns = [path("auth/register/", RegisterView.as_view()), path("auth/login/", obtain_auth_token), path("auth/me/", MeView.as_view()), path("auth/staff/", StaffListView.as_view())]
