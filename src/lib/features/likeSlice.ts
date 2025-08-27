import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { IProduct } from '../../types/index';

interface LikeState {
  value: IProduct[];
}

const initialState: LikeState = {
  value: [],
};

export const likeSlice = createSlice({
  name: 'like',
  initialState,
  reducers: {
    toggleLike: (state, action: PayloadAction<IProduct>) => {
      const exists = state.value.find((p) => p.id === action.payload.id);
      if (exists) {
        state.value = state.value.filter((p) => p.id !== action.payload.id);
      } else {
        state.value.push(action.payload);
      }
    },
  },
});

export const { toggleLike } = likeSlice.actions;
export default likeSlice.reducer;
