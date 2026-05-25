from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/', include('apps.users.urls')),
    path('api/core/', include('apps.core.urls')),
    path('api/ai/', include('apps.ai_engine.urls')),       # <-- must be present
    path('api/analytics/', include('apps.analytics.urls')),
]