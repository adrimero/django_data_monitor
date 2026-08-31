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
    unique_authors = len(set(post['userId'] for post in posts))
    avg_posts_per_author = round(total_responses / unique_authors, 1) if unique_authors else 0
    avg_title_length = round(sum(len(post['title']) for post in posts) / total_responses, 1) if total_responses else 0

    data = {
        'title': "Landing Page' Dashboard",
        'posts': posts[:5],
        'total_responses': total_responses,
        'unique_authors': unique_authors,
        'avg_posts_per_author': avg_posts_per_author,
        'avg_title_length': avg_title_length,
    }

    return render(request, 'dashboard/index.html', data)