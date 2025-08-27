import { memo } from 'react';
import Mapping from '../../components/mapping';
import { useSelector } from 'react-redux';
import type { RootState } from '../../lib';

const Like = () => {
  const tanlangan = useSelector((state:RootState)=> state.toggleLike.value)
  return (
    <div className="Like">
      <Mapping data={tanlangan}/>
    </div>
  );
};

export default memo(Like);