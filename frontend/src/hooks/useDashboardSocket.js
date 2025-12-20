import { useState, useEffect, useRef } from 'react';

export const useDashboardSocket = () => {
  const [socket, setSocket] = useState(null);
  const [dashboardData, setDashboardData] = useState({
    total_students: 0,
    total_teachers: 0,
    total_books: 0,
    attendance_today: 0,
    faculty_distribution: [],
    library_stats: {
      total_books: 0,
      available: 0,
      issued: 0,
    }
  });
  const [attendanceUpdates, setAttendanceUpdates] = useState([]);
  const [libraryUpdates, setLibraryUpdates] = useState([]);
  
  useEffect(() => {
    // Create WebSocket connection
    const wsUrl = process.env.REACT_APP_WS_URL || 'ws://localhost:8000/ws/dashboard/';
    const newSocket = new WebSocket(wsUrl);
    
    newSocket.onopen = () => {
      console.log('WebSocket connection established');
      setSocket(newSocket);
    };
    
    newSocket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      
      if (data.type === 'dashboard_update') {
        setDashboardData(data.data);
      }
    };
    
    newSocket.onclose = () => {
      console.log('WebSocket connection closed');
      // Try to reconnect after 3 seconds
      setTimeout(() => {
        setSocket(new WebSocket(wsUrl));
      }, 3000);
    };
    
    return () => {
      newSocket.close();
    };
  }, []);
  
  // Function to send attendance update
  const sendAttendanceUpdate = (update) => {
    if (socket && socket.readyState === WebSocket.OPEN) {
      setAttendanceUpdates(prev => [
        ...prev.slice(-4), // Keep only the last 5 updates
        {
          id: Date.now(),
          ...update,
          timestamp: new Date()
        }
      ]);
    }
  };
  
  // Function to send library update
  const sendLibraryUpdate = (update) => {
    if (socket && socket.readyState === WebSocket.OPEN) {
      setLibraryUpdates(prev => [
        ...prev.slice(-4), // Keep only the last 5 updates
        {
          id: Date.now(),
          ...update,
          timestamp: new Date()
        }
      ]);
    }
  };
  
  return {
    dashboardData,
    attendanceUpdates,
    libraryUpdates,
    sendAttendanceUpdate,
    sendLibraryUpdate
  };
};