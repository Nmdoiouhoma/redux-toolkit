import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getShoppingList, addItem as apiAddItem, deleteItem as apiDeleteItem } from './api';

export const fetchShoppingList = createAsyncThunk('shoppingList/fetch', async () => {
  const data = await getShoppingList();
  return data;
});

export const addShoppingItem = createAsyncThunk('shoppingList/add', async (item) => {
  const created = await apiAddItem(item);
  return created;
});

export const deleteShoppingItem = createAsyncThunk('shoppingList/delete', async (itemId) => {
  await apiDeleteItem(itemId);
  return itemId;
});

const shoppingListSlice = createSlice({
  name: 'shoppingList',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {
    addItem: (state, action) => {
      state.items.push(action.payload);
    },
    removeItem: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload.id);
    },
    clearList: (state) => {
      state.items = [];
    }
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchShoppingList.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchShoppingList.fulfilled, (state, action) => {
        state.items = action.payload;
        state.status = 'succeeded';
      })
      .addCase(fetchShoppingList.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error?.message || 'Failed to fetch shopping list';
      })
      .addCase(addShoppingItem.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(deleteShoppingItem.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
      });
  }
});

export const { addItem, removeItem, clearList } = shoppingListSlice.actions;
export default shoppingListSlice.reducer;
