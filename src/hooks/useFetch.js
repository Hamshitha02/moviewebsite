import { useState, useEffect, useCallback } from 'react';

export const useFetch = (fetchFunction) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const execute = useCallback(async (...args) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchFunction(...args);
      setData(response.data);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.status_message || err.message || 'An error occurred');
      return null;
    } finally {
      setLoading(false);
    }
  }, [fetchFunction]);

  return { data, loading, error, execute };
};
