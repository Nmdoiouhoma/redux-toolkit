import axios from "axios";

// URL correcte de ton JSON Server (port 3001)
const API_URL = "http://localhost:3001/shoppingList";

async function getShoppingList() {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error("Erreur lors de la récupération de la liste de courses :", error);
    throw error;
  }
}

async function addItem(item) {
  try {
    if (!item?.name) {
      throw new Error("Nom de l'élément requis");
    }
    const response = await axios.post(API_URL, item);
    return response.data;
  } catch (error) {
    console.error("Erreur lors de l'ajout d'un élément à la liste de courses :", error);
    throw error;
  }
}

async function deleteItem(itemId) {
  try {
    await axios.delete(`${API_URL}/${itemId}`);
  } catch (error) {
    console.error("Erreur lors de la suppression d'un élément de la liste de courses :", error);
    throw error;
  }
}

export { getShoppingList, addItem, deleteItem };