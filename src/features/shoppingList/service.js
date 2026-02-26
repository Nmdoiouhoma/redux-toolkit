import axios from 'axios';
import shoppingSlice from '../features/shoppingList/slice';
import api from '../features/shoppingList/api';
function service () {
  const getAddItem = api.addItem;
  const getDeleteItem = api.deleteItem;
  const getShoppingList = api.getShoppingList;

}