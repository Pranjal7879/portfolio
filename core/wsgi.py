"""
WSGI config for core project.

It exposes the WSGI callable as a module-level variable named ``application``.
"""

import os
from pathlib import Path
from django.core.wsgi import get_wsgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')

application = get_wsgi_application()
app = application


def _bootstrap_vercel_runtime():
    """Initialize migrations and optional env-configured superuser on Vercel cold starts."""
    if not os.environ.get('VERCEL'):
        return

    try:
        from django.core.management import call_command

        if os.environ.get('DATABASE_URL') or os.environ.get('POSTGRES_URL') or not Path('/tmp/db.sqlite3').exists():
            call_command('migrate', verbosity=0, interactive=False)

        admin_user = os.environ.get('DJANGO_SUPERUSER_USERNAME', '').strip()
        admin_pass = os.environ.get('DJANGO_SUPERUSER_PASSWORD', '').strip()
        admin_email = os.environ.get('DJANGO_SUPERUSER_EMAIL', 'pranjalshuklaji2002@gmail.com').strip()

        if admin_user and admin_pass:
            from django.contrib.auth import get_user_model
            User = get_user_model()
            if not User.objects.filter(username=admin_user).exists():
                User.objects.create_superuser(username=admin_user, email=admin_email, password=admin_pass)
    except Exception:
        pass


_bootstrap_vercel_runtime()
