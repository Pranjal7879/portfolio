from django.urls import path
from . import views

app_name = 'portfolio'

urlpatterns = [
    path('', views.index, name='index'),
    path('inquiries/', views.inquiries_view, name='inquiries'),
    path('inquiries/<int:inquiry_id>/toggle/', views.toggle_inquiry_status, name='toggle_inquiry'),
    path('api/contact/', views.contact_api, name='contact_api'),
    path('api/profile/', views.profile_api, name='profile_api'),
]
