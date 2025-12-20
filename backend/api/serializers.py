from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Faculty, Student, Teacher, Book, BookLoan, Attendance

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'first_name', 'last_name', 'email']

class FacultySerializer(serializers.ModelSerializer):
    class Meta:
        model = Faculty
        fields = '__all__'

class StudentSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    faculty_name = serializers.CharField(source='faculty.name', read_only=True)
    
    class Meta:
        model = Student
        fields = ['id', 'user', 'roll_number', 'faculty', 'faculty_name', 'semester', 'phone', 'address']

class TeacherSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    faculty_name = serializers.CharField(source='faculty.name', read_only=True)
    
    class Meta:
        model = Teacher
        fields = ['id', 'user', 'employee_id', 'faculty', 'faculty_name', 'subjects', 'phone']

class BookSerializer(serializers.ModelSerializer):
    class Meta:
        model = Book
        fields = '__all__'

class BookLoanSerializer(serializers.ModelSerializer):
    student_name = serializers.CharField(source='student.user.first_name', read_only=True)
    book_title = serializers.CharField(source='book.title', read_only=True)
    
    class Meta:
        model = BookLoan
        fields = ['id', 'student', 'student_name', 'book', 'book_title', 'issued_at', 'due_date', 'returned_at']

class AttendanceSerializer(serializers.ModelSerializer):
    student_name = serializers.CharField(source='student.user.first_name', read_only=True)
    
    class Meta:
        model = Attendance
        fields = ['id', 'student', 'student_name', 'subject', 'date', 'is_present']