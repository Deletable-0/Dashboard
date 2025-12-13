import { useState, useEffect } from 'react';

export const useDashboardSocket = () => {
  const [socket, setSocket] = useState(null);
  const [attendanceUpdates, setAttendanceUpdates] = useState([]);
  const [libraryUpdates, setLibraryUpdates] = useState([]);

  useEffect(() => {
    // In a real implementation, this would connect to a WebSocket server
    // For this example, we'll simulate it with intervals
    const interval = setInterval(() => {
      // Simulate random attendance updates
      if (Math.random() > 0.7) {
        const faculties = ['BIT', 'BHM', 'Civil Engineering', 'BBA'];
        const randomFaculty = faculties[Math.floor(Math.random() * faculties.length)];
        const isPresent = Math.random() > 0.2;
        
        setAttendanceUpdates(prev => [
          ...prev.slice(-4), // Keep only the last 5 updates
          {
            id: Date.now(),
            faculty: randomFaculty,
            studentId: `STU${Math.floor(Math.random() * 1000)}`,
            status: isPresent ? 'Present' : 'Absent',
            timestamp: new Date()
          }
        ]);
      }

      // Simulate random library updates
      if (Math.random() > 0.8) {
        const isBorrow = Math.random() > 0.5;
        
        setLibraryUpdates(prev => [
          ...prev.slice(-4), // Keep only the last 5 updates
          {
            id: Date.now(),
            action: isBorrow ? 'Borrowed' : 'Returned',
            bookTitle: `Book ${Math.floor(Math.random() * 100)}`,
            studentId: `STU${Math.floor(Math.random() * 1000)}`,
            timestamp: new Date()
          }
        ]);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return {
    attendanceUpdates,
    libraryUpdates
  };
};

export default useDashboardSocket;