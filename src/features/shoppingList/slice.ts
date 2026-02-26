import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

const API_URL = 'http://localhost:3001/shoppingList';

export const fetchShoppingList = createAsyncThunk('shoppingList/fetch', async () => {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
  return (await res.json()) as any[];
});

export const addShoppingItem = createAsyncThunk('shoppingList/add', async (item: { name: string }) => {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item),
  });
  if (!res.ok) throw new Error(`Add failed: ${res.status}`);
  return (await res.json()) as any;
});

export const deleteShoppingItem = createAsyncThunk('shoppingList/delete', async (itemId: number | string) => {
  const res = await fetch(`${API_URL}/${itemId}`, { method: 'DELETE' });
  if (!res.ok) throw new Error(`Delete failed: ${res.status}`);
  return itemId;
});

const shoppingListSlice = createSlice({
  name: 'shoppingList',
  initialState: { items: [] as any[], status: 'idle' as 'idle' | 'loading' | 'succeeded' | 'failed', error: null as string | null },
  reducers: {
    addItem: (state, action) => {
      state.items.push(action.payload);
    },
    removeItem: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload.id);
    },
    clearList: (state) => {
      state.items = [];
    },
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
      .addCase(addShoppingItem.rejected, (state, action) => {
        state.error = action.error?.message || "Failed to add item";
      })
      .addCase(deleteShoppingItem.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
      })
      .addCase(deleteShoppingItem.rejected, (state, action) => {
        state.error = action.error?.message || "Failed to delete item";
      });
  },
});

export const { addItem, removeItem, clearList } = shoppingListSlice.actions;
export default shoppingListSlice.reducer;

