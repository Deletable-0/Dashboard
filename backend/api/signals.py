# api/signals.py
from django.db.models.signals import post_save
from django.dispatch import receiver
from channels.layers import get_channel_layer
from asgiref.sync import async_to_sync
from .models import Student, Teacher, Book, BookLoan, Attendance

@receiver(post_save, sender=Student)
def student_saved(sender, instance, created, **kwargs):
    channel_layer = get_channel_layer()
    async_to_sync(channel_layer.group_send)(
        'dashboard', # This group name must match in your consumer
        {
            'type': 'dashboard.update', # This calls the .dashboard_update() method in the consumer
            'message': 'Student data updated'
        }
    )

# Add similar receivers for other models to trigger updates
@receiver(post_save, sender=Teacher)
def teacher_saved(sender, instance, created, **kwargs):
    channel_layer = get_channel_layer()
    async_to_sync(channel_layer.group_send)(
        'dashboard',
        {
            'type': 'dashboard.update',
            'message': 'Teacher data updated'
        }
    )

@receiver(post_save, sender=Book)
def book_saved(sender, instance, created, **kwargs):
    channel_layer = get_channel_layer()
    async_to_sync(channel_layer.group_send)(
        'dashboard',
        {
            'type': 'dashboard.update',
            'message': 'Book data updated'
        }
    )

@receiver(post_save, sender=BookLoan)
def bookloan_saved(sender, instance, created, **kwargs):
    channel_layer = get_channel_layer()
    async_to_sync(channel_layer.group_send)(
        'dashboard',
        {
            'type': 'dashboard.update',
            'message': 'Book loan data updated'
        }
    )

@receiver(post_save, sender=Attendance)
def attendance_saved(sender, instance, created, **kwargs):
    channel_layer = get_channel_layer()
    async_to_sync(channel_layer.group_send)(
        'dashboard',
        {
            'type': 'dashboard.update',
            'message': 'Attendance data updated'
        }
    )