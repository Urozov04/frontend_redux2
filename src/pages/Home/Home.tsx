import { memo } from 'react';
import Mapping from '../../components/mapping';
import { useFetch } from '../../hooks/useFetch';
import type { IProduct } from '../../types';



const Home = () => {
  const { data } = useFetch<IProduct[] | null>('products');
  console.log(data);

  return (
    <div className="Home">
      <Mapping data={data ?? []} />
    </div>
  );
};

export default memo(Home);
