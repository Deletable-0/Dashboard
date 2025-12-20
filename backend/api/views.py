from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Count, Sum
from .models import Faculty, Student, Teacher, Book, BookLoan, Attendance
from .serializers import (
    FacultySerializer, StudentSerializer, TeacherSerializer,
    BookSerializer, BookLoanSerializer, AttendanceSerializer
)

class FacultyViewSet(viewsets.ModelViewSet):
    queryset = Faculty.objects.all()
    serializer_class = FacultySerializer
    
    @action(detail=True, methods=['get'])
    def stats(self, request, pk=None):
        faculty = self.get_object()
        students_count = Student.objects.filter(faculty=faculty).count()
        teachers_count = Teacher.objects.filter(faculty=faculty).count()
        books_borrowed = BookLoan.objects.filter(
            student__faculty=faculty, returned_at__isnull=True
        ).count()
        
        return Response({
            'students': students_count,
            'teachers': teachers_count,
            'books_borrowed': books_borrowed
        })

class StudentViewSet(viewsets.ModelViewSet):
    queryset = Student.objects.all()
    serializer_class = StudentSerializer
    
    def get_queryset(self):
        queryset = Student.objects.all()
        faculty = self.request.query_params.get('faculty', None)
        semester = self.request.query_params.get('semester', None)
        search = self.request.query_params.get('search', None)
        
        if faculty is not None:
            queryset = queryset.filter(faculty__code=faculty)
        if semester is not None:
            queryset = queryset.filter(semester=semester)
        if search is not None:
            queryset = queryset.filter(
                user__first_name__icontains=search
            ) | queryset.filter(
                roll_number__icontains=search
            )
        
        return queryset

class TeacherViewSet(viewsets.ModelViewSet):
    queryset = Teacher.objects.all()
    serializer_class = TeacherSerializer
    
    def get_queryset(self):
        queryset = Teacher.objects.all()
        faculty = self.request.query_params.get('faculty', None)
        subject = self.request.query_params.get('subject', None)
        search = self.request.query_params.get('search', None)
        
        if faculty is not None:
            queryset = queryset.filter(faculty__code=faculty)
        if subject is not None:
            queryset = queryset.filter(subjects__icontains=subject)
        if search is not None:
            queryset = queryset.filter(
                user__first_name__icontains=search
            ) | queryset.filter(
                employee_id__icontains=search
            )
        
        return queryset

class BookViewSet(viewsets.ModelViewSet):
    queryset = Book.objects.all()
    serializer_class = BookSerializer

class BookLoanViewSet(viewsets.ModelViewSet):
    queryset = BookLoan.objects.all()
    serializer_class = BookLoanSerializer
    
    def create(self, request, *args, **kwargs):
        response = super().create(request, *args, **kwargs)
        
        # Update available copies
        book = Book.objects.get(id=request.data.get('book'))
        book.available_copies -= 1
        book.save()
        
        return response
    
    @action(detail=True, methods=['post'])
    def return_book(self, request, pk=None):
        loan = self.get_object()
        loan.returned_at = timezone.now()
        loan.save()
        
        # Update available copies
        book = loan.book
        book.available_copies += 1
        book.save()
        
        return Response({'status': 'book returned'})

class AttendanceViewSet(viewsets.ModelViewSet):
    queryset = Attendance.objects.all()
    serializer_class = AttendanceSerializer
    
    def get_queryset(self):
        queryset = Attendance.objects.all()
        faculty = self.request.query_params.get('faculty', None)
        date = self.request.query_params.get('date', None)
        student = self.request.query_params.get('student', None)
        
        if faculty is not None:
            queryset = queryset.filter(student__faculty__code=faculty)
        if date is not None:
            queryset = queryset.filter(date=date)
        if student is not None:
            queryset = queryset.filter(student__roll_number__icontains=student)
        
        return queryset

class DashboardViewSet(viewsets.ViewSet):
    def list(self, request):
        # Get counts
        total_students = Student.objects.count()
        total_teachers = Teacher.objects.count()
        total_books = Book.objects.aggregate(Sum('total_copies'))['total_copies__sum'] or 0
        
        # Get today's attendance
        from django.utils import timezone
        today = timezone.now().date()
        today_attendance = Attendance.objects.filter(date=today)
        total_present = today_attendance.filter(is_present=True).count()
        total_attendance = today_attendance.count()
        attendance_percentage = (total_present / total_attendance * 100) if total_attendance > 0 else 0
        
        return Response({
            'total_students': total_students,
            'total_teachers': total_teachers,
            'total_books': total_books,
            'attendance_today': round(attendance_percentage, 1)
        })