import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchShoppingList, deleteShoppingItem } from '../features/shoppingList/slice';


const ShoppingList = () => {
  const dispatch = useDispatch<any>();
  const { items, status, error } = useSelector((state: any) => state.shoppingList);

  useEffect(() => {
    dispatch(fetchShoppingList());
  }, [dispatch]);

  if (status === 'loading') {
    return <p>Loading...</p>;
  }
  if (status === 'failed') {
    return <p>Error: {error || 'Unknown error'}</p>;
  }

  return (
    <div>
      {items.length === 0 ? (
        <p>No items found</p>
      ) : (
        <ul>
          {items?.map((item: any) => (
            <li key={item.id}>
              {item.name}
              <button onClick={() => dispatch(deleteShoppingItem(item.id) as any)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ShoppingList;