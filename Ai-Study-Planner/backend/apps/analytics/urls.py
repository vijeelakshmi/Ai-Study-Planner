from django.urls import path
from .views import dashboard_stats, generate_pdf_report

urlpatterns = [
    path('stats/', dashboard_stats),
    path('report/', generate_pdf_report),
]