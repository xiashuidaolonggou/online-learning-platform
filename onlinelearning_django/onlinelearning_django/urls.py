"""
URL configuration for onlinelearning_django project.
"""
from django.contrib import admin
from django.http import JsonResponse
from django.urls import path, include

# Admin site config
admin.site.site_header = 'Online Learning Platform Admin'
admin.site.site_title = 'Online Learning Platform'
admin.site.index_title = 'Management'

def api_root(request):
    return JsonResponse({
        "name": "Online Learning Platform API",
        "version": "1.0",
        "endpoints": {
            "admin": "/admin/",
            "api": "/api/",
            "auth_register": "/api/auth/register/",
            "auth_login": "/api/auth/login/",
        }
    })

urlpatterns = [
    path('', api_root, name='api_root'),
    path('admin/', admin.site.urls),
    path('api/', include('api.urls')),
]