import { useEffect, useState } from 'react';
import { api } from '../api';

export const useFetch = <T,>(e: string) => {
  const [data, setData] = useState<T | null>(null);

  useEffect(() => {
    api
      .get(e)
      .then((res) => setData(res.data.products))
  }, [e]);

  return { data };
};
