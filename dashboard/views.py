from django.shortcuts import render
import requests
from django.conf import settings
from django.http import HttpResponse
from django.contrib.auth.decorators import login_required, permission_required

@login_required
@permission_required('dashboard.index_viewer', raise_exception=True)
def index(request):

    response = requests.get(settings.API_URL)
    posts = response.json()
    total_responses = len(posts)

    data = {
        'title': "Landing Page' Dashboard",
        'posts': posts[:5],
        'total_responses': total_responses,
    }

    return render(request, 'dashboard/index.html', data)