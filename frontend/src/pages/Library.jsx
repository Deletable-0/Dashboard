  // Fetch books
  const fetchBooks = async () => {
    setLoading(true);
    try {
      const response = await libraryAPI.getAllBooks();
      setBooks(response.data.results || response.data);
    } catch (error) {
      console.error('Error fetching books:', error);
      setBooks([]); // Set to empty array on error
    } finally {
      setLoading(false);
    }
  };

  // Fetch loans
  const fetchLoans = async () => {
    setLoading(true);
    try {
      const response = await libraryAPI.getAllLoans();
      setLoans(response.data.results || response.data);
    } catch (error) {
      console.error('Error fetching loans:', error);
      setLoans([]); // Set to empty array on error
    } finally {
      setLoading(false);
    }
  };