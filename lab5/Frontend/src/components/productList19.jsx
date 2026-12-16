import Product from "./product";

const fetchProducts = async (signal) => {
  const resp = await fetch("https://dummyjson.com/products", { signal });
  if (!resp.ok) throw new Error("Unable to fetch products");
  const data = await resp.json();
  return data.products;
};
const fetchPromise=fetchProducts();


const ProductList19 = () => {
  const mProducts=use(fetchPromise);
  return (
    <>
      <h1>Products Found: {products.length}</h1>
      {loading && <p>Loading products...</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !error && products.length === 0 && <p>No products found.</p>}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <li key={product.id} className="rounded-lg border border-gray-200 p-4 shadow-sm">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="mb-3 h-40 w-full rounded object-cover"
            />
            <h2 className="font-semibold">{product.title}</h2>
            <p className="mt-1 text-sm text-gray-600">{product.description}</p>
            <p className="mt-2 font-medium">${product.price}</p>
          </li>
        ))}
      </ul>
    </>
  );
};

export default ProductList19;