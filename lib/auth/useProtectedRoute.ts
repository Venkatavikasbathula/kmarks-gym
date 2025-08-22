import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { getUser } from './getUser';

export function useProtectedRoute() {
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      const user = await getUser();
      if (!user) {
        router.replace('/login'); // User ledu ante login ki pampu
      }
    };
    checkAuth();
  }, []);
}
