from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    FacultyViewSet, StudentViewSet, TeacherViewSet,
    BookViewSet, BookLoanViewSet, AttendanceViewSet, DashboardViewSet
)

router = DefaultRouter()
router.register(r'faculties', FacultyViewSet)
router.register(r'students', StudentViewSet)
router.register(r'teachers', TeacherViewSet)
router.register(r'books', BookViewSet)
router.register(r'bookloans', BookLoanViewSet, basename='bookloan')
router.register(r'attendance', AttendanceViewSet)
router.register(r'dashboard', DashboardViewSet, basename='dashboard')

urlpatterns = [
    path('', include(router.urls)),
]