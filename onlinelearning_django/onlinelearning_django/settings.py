"""
Django settings for onlinelearning_django project.
"""

from pathlib import Path
from datetime import timedelta

BASE_DIR = Path(__file__).resolve().parent.parent

SECRET_KEY = 'django-insecure-o+cg816e$1qwdb4@_-@^+@9do_rtv9zqz*w!f3@27ism3^o35n'

DEBUG = True

ALLOWED_HOSTS = ['*']

# Application definition
INSTALLED_APPS = [
    'simpleui',
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    # Third party apps
    'rest_framework',
    'rest_framework_simplejwt',
    'corsheaders',
    # Local apps
    'api',
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'onlinelearning_django.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'onlinelearning_django.wsgi.application'

# Database - SQLite (development)
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}

# Password validation
AUTH_PASSWORD_VALIDATORS = [
    {
        'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator',
    },
    {
        'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator',
    },
    {
        'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator',
    },
    {
        'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator',
    },
]

# Internationalization
LANGUAGE_CODE = 'zh-hans'
TIME_ZONE = 'Asia/Shanghai'
USE_I18N = True
USE_TZ = True

# Static files
STATIC_URL = 'static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'

# Media files
MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'

# Default primary key field type
DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

# Django REST Framework
REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'rest_framework_simplejwt.authentication.JWTAuthentication',
    ],
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.IsAuthenticated',
    ],
    'DEFAULT_PAGINATION_CLASS': 'rest_framework.pagination.PageNumberPagination',
    'PAGE_SIZE': 20,
}

# JWT Settings
SIMPLE_JWT = {
    'ACCESS_TOKEN_LIFETIME': timedelta(days=7),
    'REFRESH_TOKEN_LIFETIME': timedelta(days=30),
    'ROTATE_REFRESH_TOKENS': True,
    'BLACKLIST_AFTER_ROTATION': True,
    'ALGORITHM': 'HS256',
    'SIGNING_KEY': SECRET_KEY,
    'AUTH_HEADER_TYPES': ('Bearer',),
    'AUTH_TOKEN_CLASSES': ('rest_framework_simplejwt.tokens.AccessToken',),
}

# CORS Settings
CORS_ALLOW_ALL_ORIGINS = True
CORS_ALLOW_CREDENTIALS = True

# Custom User Model
AUTH_USER_MODEL = 'api.User'

# SimpleUI Configuration
SIMPLEUI_CONFIG = {
    'system_keep': False,
    'menu_display': ['用户管理', '课程管理', '学习管理', '互动管理', '证书与通知', '认证和授权'],
    'dynamic': True,
    'menus': [
        {
            'name': '用户管理',
            'icon': 'fas fa-users',
            'models': [
                {
                    'name': '用户列表',
                    'icon': 'fas fa-user',
                    'url': '/admin/api/user/'
                },
            ]
        },
        {
            'name': '课程管理',
            'icon': 'fas fa-book-open',
            'models': [
                {
                    'name': '课程列表',
                    'icon': 'fas fa-book',
                    'url': '/admin/api/course/'
                },
                {
                    'name': '章节管理',
                    'icon': 'fas fa-list-ol',
                    'url': '/admin/api/chapter/'
                },
                {
                    'name': '课时管理',
                    'icon': 'fas fa-play-circle',
                    'url': '/admin/api/lesson/'
                },
            ]
        },
        {
            'name': '学习管理',
            'icon': 'fas fa-graduation-cap',
            'models': [
                {
                    'name': '报名记录',
                    'icon': 'fas fa-clipboard-list',
                    'url': '/admin/api/enrollment/'
                },
                {
                    'name': '作业管理',
                    'icon': 'fas fa-tasks',
                    'url': '/admin/api/assignment/'
                },
                {
                    'name': '提交记录',
                    'icon': 'fas fa-file-alt',
                    'url': '/admin/api/submission/'
                },
            ]
        },
        {
            'name': '互动管理',
            'icon': 'fas fa-comments',
            'models': [
                {
                    'name': '讨论区',
                    'icon': 'fas fa-comment-dots',
                    'url': '/admin/api/discussion/'
                },
            ]
        },
        {
            'name': '证书与通知',
            'icon': 'fas fa-bell',
            'models': [
                {
                    'name': '证书管理',
                    'icon': 'fas fa-certificate',
                    'url': '/admin/api/certificate/'
                },
                {
                    'name': '通知管理',
                    'icon': 'fas fa-envelope',
                    'url': '/admin/api/notification/'
                },
            ]
        },
    ]
}

# SimpleUI Settings
SIMPLEUI_HOME_INFO = False
SIMPLEUI_ANALYSIS = False
SIMPLEUI_DEFAULT_THEME = 'admin.lte.css'
