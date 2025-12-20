# api/models.py
from django.db import models
from django.conf import settings

# ============================================
# Faculty Model
# ============================================
class Faculty(models.Model):
    name = models.CharField(max_length=100)
    code = models.CharField(max_length=10, unique=True)
    
    def __str__(self):
        return self.name

# ============================================
# Student Model
# ============================================
class Student(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    roll_number = models.CharField(max_length=20, unique=True)
    faculty = models.ForeignKey(Faculty, on_delete=models.CASCADE)
    semester = models.IntegerField()
    phone = models.CharField(max_length=15, blank=True)
    address = models.TextField(blank=True)
    
    def __str__(self):
        return f"{self.user.first_name} {self.user.last_name}"

# ============================================
# Teacher Model
# ============================================
class Teacher(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    employee_id = models.CharField(max_length=20, unique=True)
    faculty = models.ForeignKey(Faculty, on_delete=models.CASCADE)
    subjects = models.TextField(help_text="Comma-separated list of subjects")
    phone = models.CharField(max_length=15, blank=True)
    
    def __str__(self):
        return f"{self.user.first_name} {self.user.last_name}"

# ============================================
# Book Model
# ============================================
class Book(models.Model):
    title = models.CharField(max_length=200)
    author = models.CharField(max_length=100)
    isbn = models.CharField(max_length=20, unique=True)
    total_copies = models.IntegerField(default=1)
    available_copies = models.IntegerField(default=1)
    
    def __str__(self):
        return self.title

# ============================================
# BookLoan Model
# ============================================
class BookLoan(models.Model):
    student = models.ForeignKey(Student, on_delete=models.CASCADE)
    book = models.ForeignKey(Book, on_delete=models.CASCADE)
    issued_at = models.DateTimeField(auto_now_add=True)
    due_date = models.DateField()
    returned_at = models.DateTimeField(null=True, blank=True)
    
    def __str__(self):
        return f"{self.student.user.first_name} - {self.book.title}"

# ============================================
# Attendance Model
# ============================================
class Attendance(models.Model):
    student = models.ForeignKey(Student, on_delete=models.CASCADE)
    subject = models.CharField(max_length=100)
    date = models.DateField()
    is_present = models.BooleanField(default=False)
    
    class Meta:
        # Unique constraint to prevent duplicate attendance for the same student, subject, and day
        unique_together = ('student', 'subject', 'date')
    
    def __str__(self):
        return f"{self.student.user.first_name} - {self.subject} - {self.date}"