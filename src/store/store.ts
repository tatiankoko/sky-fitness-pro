import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import { courseSliceReducer } from '@/store/features/courseSlice';
import { workoutSliceReducer } from '@/store/features/workoutSlice';
import { authSliceReducer } from '@/store/features/authSlice';
import { setupApiInterceptors } from '@/services/apiClient';

export const makeStore = () => {
  const store = configureStore({
    reducer: combineReducers({
      courses: courseSliceReducer,
      workouts: workoutSliceReducer,
      user: authSliceReducer,
    }),
  });

  if (typeof window !== 'undefined') {
    setupApiInterceptors(store.dispatch);
  }

  return store;
};

export type AppStore = ReturnType<typeof makeStore>;

type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
