import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
function CategoryPage() {
  const [products, setProduct] = useState([]); // 1. Added []
  const { categoryName } = useParams();

  useEffect(() => {
    fetch(`http://localhost:3000/api/products/${categoryName}`)
      .then((res) => {
        if (!res.ok) throw new Error("Server responded with 404");
        return res.json();
      })
      .then((data) => {
        // 2. Access the 'product' key from your backend object
        setProduct(data.product || []);
      })
      .catch((err) => console.log("Database fetch error:", err));
  }, [categoryName]);

  return (
    <main className="container text-center pt-4">
      <h1>Exploring {categoryName}</h1>
      <div className="row  g-0  gap-3">
        {" "}
        {/* 3. Added row for Bootstrap col-4 to work */}
        {products.map((item) => (
          <div
            className="col-md card mx-auto mb-4  text-center p-2 h-100"
            key={item.product_id}
          >
            <div className="card h-100 shadow-sm border-0">
              <img
                src={item.image_url}
                alt={item.name}
                className=" card-img-top product-img p-2"
              />
            </div>

            <div className="card-body text-center d-flex flex-column">
              <p className="card-title ">
                {item.name}
              </p>

              <p className="card-text flex-grow-1">{item.description}</p>
              <p className="text-success fw-bold mb-3">Price: ${item.price}</p>
              <Link className="btn btn-outline-success mt-auto">{`Learn More > Buy`}</Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

export default CategoryPage;
