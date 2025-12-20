import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/Card';
import { facultiesAPI } from '../api/faculties';
import { Users, UserCheck, BookOpen, CalendarCheck } from 'lucide-react';

const Faculties = () => {
  // Initialize state as empty array. NO DEFAULT DATA.
  const [faculties, setFaculties] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch faculties with their stats from the API
  const fetchFaculties = async () => {
    setLoading(true);
    try {
      const response = await facultiesAPI.getAll();
      // We need to fetch stats for each faculty individually
      const facultiesWithStats = await Promise.all(
        response.data.map(async (faculty) => {
          const statsResponse = await facultiesAPI.getStats(faculty.id);
          return {
            ...faculty,
            totalStudents: statsResponse.data.students || 0,
            totalTeachers: statsResponse.data.teachers || 0,
            booksBorrowed: statsResponse.data.books_borrowed || 0,
            attendanceToday: statsResponse.data.attendance_today || 0, // You'll need to implement this stat in the backend
          };
        })
      );
      setFaculties(facultiesWithStats);
    } catch (error) {
      console.error('Error fetching faculties:', error);
      // On error, ensure state is an empty array
      setFaculties([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFaculties();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="loading loading-spinner loading-lg"></div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Faculties</h1>

      {faculties.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {faculties.map((faculty) => (
            <Card key={faculty.id} className="h-full">
              <div className="card-body">
                <h2 className="card-title text-lg">{faculty.name}</h2>

                <div className="grid grid-cols-2 gap-4 my-4">
                  <div className="stat">
                    <div className="stat-figure text-primary">
                      <Users size={20} />
                    </div>
                    <div className="stat-title text-xs">Students</div>
                    <div className="stat-value text-lg">{faculty.totalStudents}</div>
                  </div>

                  <div className="stat">
                    <div className="stat-figure text-secondary">
                      <UserCheck size={20} />
                    </div>
                    <div className="stat-title text-xs">Teachers</div>
                    <div className="stat-value text-lg">{faculty.totalTeachers}</div>
                  </div>

                  <div className="stat">
                    <div className="stat-figure text-accent">
                      <BookOpen size={20} />
                    </div>
                    <div className="stat-title text-xs">Books</div>
                    <div className="stat-value text-lg">{faculty.booksBorrowed}</div>
                  </div>

                  <div className="stat">
                    <div className="stat-figure text-info">
                      <CalendarCheck size={20} />
                    </div>
                    <div className="stat-title text-xs">Attendance</div>
                    <div className="stat-value text-lg">{faculty.attendanceToday}%</div>
                  </div>
                </div>

                <div className="card-actions justify-end">
                  <Link
                    to={`/faculties/${faculty.id}`}
                    className="btn btn-primary btn-sm"
                  >
                    View Overview
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="flex justify-center items-center h-64">
          <p className="text-center opacity-70">No faculty data available. Please add some faculties.</p>
        </div>
      )}
    </div>
  );
};

export default Faculties;