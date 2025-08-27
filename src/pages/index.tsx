import { memo, Suspense } from 'react';
import { useRoutes } from 'react-router-dom';
import Layout from './layout';
import Like from './Like/Like';
import Card from './card/Card';

const MainRoute = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      {useRoutes([
        {
          path: '/',
          element: <Layout />,
          children: [
            {
              path: '/saralanganlar',
              element: <Like />,
            },

            {
                path:'savat',
                element:<Card/>
            }
          ],
        },
      ])}
    </Suspense>
  );
};

export default memo(MainRoute);
