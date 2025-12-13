import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/Card';
import { facultiesAPI } from '../api/faculties';
import { Users, UserCheck, BookOpen, CalendarCheck } from 'lucide-react';

const Faculties = () => {
  const [faculties, setFaculties] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch faculties
  const fetchFaculties = async () => {
    setLoading(true);
    try {
      const response = await facultiesAPI.getAll();
      setFaculties(response.data);
    } catch (error) {
      console.error('Error fetching faculties:', error);
      // For demo purposes, use dummy data
      setFaculties([
        {
          id: 'bit',
          name: 'BIT (Bachelor in Information Technology)',
          totalStudents: 350,
          totalTeachers: 25,
          booksBorrowed: 1250,
          attendanceToday: 87,
        },
        {
          id: 'bhm',
          name: 'BHM (Bachelor in Hotel Management)',
          totalStudents: 200,
          totalTeachers: 15,
          booksBorrowed: 750,
          attendanceToday: 92,
        },
        {
          id: 'civil',
          name: 'Civil Engineering',
          totalStudents: 250,
          totalTeachers: 20,
          booksBorrowed: 900,
          attendanceToday: 85,
        },
        {
          id: 'bba',
          name: 'BBA (Bachelor of Business Administration)',
          totalStudents: 180,
          totalTeachers: 15,
          booksBorrowed: 650,
          attendanceToday: 90,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFaculties();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Faculties</h1>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="loading loading-spinner loading-lg"></div>
        </div>
      ) : (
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
      )}
    </div>
  );
};

export default Faculties;