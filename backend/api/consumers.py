import json
from channels.generic.websocket import AsyncWebsocketConsumer
from channels.db import database_sync_to_async
from django.db.models import Count, Sum
from .models import Faculty, Student, Teacher, Book, BookLoan, Attendance

class DashboardConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        await self.accept()
        
        # Send initial dashboard data
        await self.send_dashboard_data()
    
    async def disconnect(self, close_code):
        pass
    
    async def send_dashboard_data(self):
        # Get counts
        total_students = await database_sync_to_async(Student.objects.count)()
        total_teachers = await database_sync_to_async(Teacher.objects.count)()
        total_books = await database_sync_to_async(
            lambda: Book.objects.aggregate(Sum('total_copies'))['total_copies__sum'] or 0
        )()
        
        # Get today's attendance
        from django.utils import timezone
        today = timezone.now().date()
        today_attendance = await database_sync_to_async(
            lambda: Attendance.objects.filter(date=today)
        )()
        total_present = await database_sync_to_async(
            lambda: today_attendance.filter(is_present=True).count()
        )()
        total_attendance = await database_sync_to_async(lambda: today_attendance.count)()
        attendance_percentage = (total_present / total_attendance * 100) if total_attendance > 0 else 0
        
        # Get faculty-wise student distribution
        faculties = await database_sync_to_async(
            lambda: list(Faculty.objects.annotate(
                student_count=Count('student')
            ).values('name', 'student_count'))
        )()
        
        # Get library stats
        total_books_count = await database_sync_to_async(Book.objects.count)()
        available_books = await database_sync_to_async(
            lambda: Book.objects.aggregate(Sum('available_copies'))['available_copies__sum'] or 0
        )()
        issued_books = await database_sync_to_async(
            lambda: BookLoan.objects.filter(returned_at__isnull=True).count()
        )()
        
        # Send data to client
        await self.send(text_data=json.dumps({
            'type': 'dashboard_update',
            'data': {
                'total_students': total_students,
                'total_teachers': total_teachers,
                'total_books': total_books,
                'attendance_today': round(attendance_percentage, 1),
                'faculty_distribution': faculties,
                'library_stats': {
                    'total_books': total_books_count,
                    'available': available_books,
                    'issued': issued_books,
                }
            }
        }))

class NotificationConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        await self.accept()
    
    async def disconnect(self, close_code):
        pass
    
    async def send_notification(self, event):
        # This method would be called from signals to send notifications
        await self.send(text_data=json.dumps({
            'type': 'notification',
            'message': event['message']
        }))