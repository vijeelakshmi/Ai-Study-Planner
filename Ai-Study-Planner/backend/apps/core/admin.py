from django.contrib import admin
from .models import Subject, Task, StudySession, Score, Exam

admin.site.register(Subject)
admin.site.register(Task)
admin.site.register(StudySession)
admin.site.register(Score)
admin.site.register(Exam)