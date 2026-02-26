import AddItemForm from '../components/AddItemForm'
import ShoppingList from '../components/ShoppingList'
import MyAppNav from '../components/NavLink'
const Home = () => {
  return (
    <div>
      <h1>Shopping List</h1>
      <AddItemForm />
      <ShoppingList />
    </div>
  );
};

export default Home;