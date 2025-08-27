import { configureStore } from '@reduxjs/toolkit';
import toggleLike from './features/likeSlice';

const store = configureStore({
  reducer: {
    toggleLike,
  },
});

export default store;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
