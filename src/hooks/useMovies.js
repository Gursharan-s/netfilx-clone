import { useState, useEffect } from 'react';

/**
 * Custom hook for fetching movie data
 * @param {function} fetchFunction - API function to call
 * @param {array} args - Arguments to pass to fetch function
 * @returns {object} - { data, loading, error }
 */
export function useMovies(fetchFunction, args = []) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const result = await fetchFunction(...args);
        if (mounted) {
          setData(result);
        }
      } catch (err) {
        if (mounted) {
          setError(err.message);
          console.error('Error fetching movies:', err);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      mounted = false;
    };
  }, [fetchFunction, JSON.stringify(args)]);

  return { data, loading, error };
}

export default useMovies;
