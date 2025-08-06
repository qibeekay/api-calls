import axios from "axios";
import "./App.css";
import { useEffect, useState } from "react";
import CreateProduct from "./CreateProduct";
import { ToastContainer } from "react-toastify";

function App() {
  const [products, setProducts] = useState([]);

  const url = import.meta.env.VITE_API_URL;
  const token = import.meta.env.VITE_BEARER_TOKEN;

  const fetchProduct = async () => {
    try {
      const res = await axios.get(`${url}/store/product.php`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("Response", res.data);
      setProducts(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  console.log("Products", products);

  useEffect(() => {
    fetchProduct();
  }, []);
  return (
    <div>
      <ul>
        {products?.map((product) => (
          <li key={product.id}>
            <p>{product?.name}</p>
            <img src={product?.image} alt="" />
          </li>
        ))}
      </ul>

      <CreateProduct />

      <ToastContainer />
    </div>
  );
}

export default App;
