import axios from "axios";
import { useEffect, useState } from "react";
import { TailSpin } from "react-loader-spinner";

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [search, SetSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("https://fakestoreapi.com/products");
      setProducts(res.data);
      console.log("res", res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase()),
  );

  if (loading) {
    return (
      <>
        <TailSpin color="#00BFFF" height={80} width={80} />
        <h1>loading...</h1>
      </>
    );
  }

  return (
    <>
      <div className="p-5">
        <input
          placeholder="serach"
          className="border p-2 mb-4"
          onChange={(e) => SetSearch(e.target.value)}
        />

        <div className="grid grid-cols-3 gap-4">
          {filtered.map((item) => (
            <div key={item.id} className="borde -p-4">
              <img src={item.image} className="h-32 mx-auto" alt={item.title} />
              <h3>${item.price}</h3>
              <p>{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
