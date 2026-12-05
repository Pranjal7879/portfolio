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

# Ensure ephemeral SQLite schema exists on Vercel when no external DATABASE_URL is attached
if os.environ.get('VERCEL') and not os.environ.get('DATABASE_URL'):
    tmp_db = Path('/tmp/db.sqlite3')
    if not tmp_db.exists():
        try:
            from django.core.management import call_command
            call_command('migrate', verbosity=0, interactive=False)
        except Exception:
            pass
