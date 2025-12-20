  // Fetch students
  const fetchStudents = async () => {
    setLoading(true);
    try {
      const params = {
        ...filters,
        search: searchQuery,
      };
      const response = await studentsAPI.getAll(params);
      // DRF ViewSets often wrap results in a 'results' key for pagination
      setStudents(response.data.results || response.data);
    } catch (error) {
      console.error('Error fetching students:', error);
      // IMPORTANT: Do NOT set dummy data here. Let the API fail gracefully.
      setStudents([]); // Set to empty array on error
    } finally {
      setLoading(false);
    }
  };