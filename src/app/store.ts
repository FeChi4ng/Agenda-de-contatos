import { configureStore } from '@reduxjs/toolkit';
import contatosReducer from '../features/contatos/contatosSlice';

export const store = configureStore({
reducer: {
    contatos: contatosReducer,
},
});

// Tipos para usar nos hooks
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;