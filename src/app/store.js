import { configureStore } from '@reduxjs/toolkit';
import shoppingListReducer from '../features/shoppingList/slice';

const store = configureStore({
  reducer: {
    shoppingList: shoppingListReducer,
  },
});

export default store;
