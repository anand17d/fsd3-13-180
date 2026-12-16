const Product = ({ price, thumbnail, rating, title }) => {
  return (
    <article className="rounded-lg border border-gray-200 p-4 shadow-sm">
      <img src={thumbnail} alt={title} className="mb-3 h-40 w-full rounded object-cover" />
      <h2 className="font-semibold">{title}</h2>
      <p className="mt-1 text-sm text-gray-600">Rating: {rating}</p>
      <p className="mt-2 font-medium">${price}</p>
    </article>
  );
};

export default Product;