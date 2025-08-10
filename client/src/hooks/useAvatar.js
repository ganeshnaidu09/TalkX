import { useState, useCallback } from 'react';
import { Buffer } from 'buffer';
import axios from 'axios';

const genRandomNum = () => Math.floor(Math.random() * 1000);

export const useAvatar = () => {
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchAvatar = useCallback(async () => {
    setError(null);
    setIsLoading(true);

    try {
      // Use the environment variable for the avatar API URL
      const AVATAR_API = `https://api.dicebear.com/9.x/micah/svg?seed=${genRandomNum()}&backgroundColor=transparent`;
      const response = await axios.request({
        method: 'GET',
        url: AVATAR_API
      });
      if (response?.data) {
        const result = Buffer.from(response.data);
        return result.toString('base64');
      }
    } catch (e) {
      setError(e?.response?.data || e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { error, isLoading, fetchAvatar };
};

