from django.urls import path
from .views import (
    get_students,
    create_student,
    get_student,
    update_student,
    delete_student
)

urlpatterns = [
    path('students/', get_students),
    path('students/create/', create_student),
    path('students/<int:pk>/', get_student),
    path('students/<int:pk>/update/', update_student),
    path('students/<int:pk>/delete/', delete_student),
]
