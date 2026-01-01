from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from rest_framework.pagination import PageNumberPagination
from .models import Student
from .serializers import StudentSerializer


# 🔹 GET ALL STUDENTS (WITH PAGINATION)
@api_view(['GET'])
def get_students(request):
    students = Student.objects.all().order_by('-id')

    paginator = PageNumberPagination()
    paginator.page_size = 5

    paginated_students = paginator.paginate_queryset(students, request)
    serializer = StudentSerializer(paginated_students, many=True)

    return paginator.get_paginated_response(serializer.data)


# 🔹 CREATE STUDENT
@api_view(['POST'])
def create_student(request):
    serializer = StudentSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# 🔹 GET SINGLE STUDENT
@api_view(['GET'])
def get_student(request, pk):
    try:
        student = Student.objects.get(id=pk)
    except Student.DoesNotExist:
        return Response({"error": "Student not found"}, status=status.HTTP_404_NOT_FOUND)

    serializer = StudentSerializer(student)
    return Response(serializer.data)


# 🔹 UPDATE STUDENT
@api_view(['PUT'])
def update_student(request, pk):
    try:
        student = Student.objects.get(id=pk)
    except Student.DoesNotExist:
        return Response({"error": "Student not found"}, status=status.HTTP_404_NOT_FOUND)

    serializer = StudentSerializer(student, data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# 🔹 DELETE STUDENT
@api_view(['DELETE'])
def delete_student(request, pk):
    try:
        student = Student.objects.get(id=pk)
    except Student.DoesNotExist:
        return Response({"error": "Student not found"}, status=status.HTTP_404_NOT_FOUND)

    student.delete()
    return Response({"message": "Student deleted"}, status=status.HTTP_204_NO_CONTENT)
