import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addShoppingItem } from '../features/shoppingList/slice';

const AddItemForm = () => {
  const dispatch = useDispatch<any>();
  const [itemName, setItemName] = useState<string>('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (itemName.trim()) {
      dispatch(addShoppingItem({ name: itemName }) as any);
      setItemName('');
    }
  };
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={itemName}
        onChange={(e) => setItemName(e.target.value)}
        placeholder="Add a new item"
      />
      <button type="submit">Add</button>
    </form>
  );
};

export default AddItemForm;
