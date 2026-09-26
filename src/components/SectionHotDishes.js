import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../static/SectionHotDishes.css";

const formatPrice = (n) => n.toLocaleString("vi-VN") + "₫";

const SectionHotDishes = () => {
    const [hotDishes, setHotDishes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch("https://dummyjson.com/recipes?limit=6&sortBy=rating&order=desc") // thay url vao day
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Network response was not ok");
                }
                return response.json();
            })
            .then((data) => setHotDishes(data.recipes))
            .catch((err) => {
                console.error("Error fetching hot dishes:", err);
                setError(err);
            })
            .finally(() => setLoading(false));
    }, []);

    return (
        <section className="dishes">
            <div className="dishes-head">
                <h2>Món Ăn Nổi Bật Hôm Nay</h2>
                <p>Được thực khách yêu thích và đánh giá cao nhất</p>
            </div>

            {error && <div className="dishes-state">Lỗi: {error.message}</div>}

            <div className="dishes-grid">
                {loading &&
                    Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="dish-card skeleton" />
                    ))}

                {hotDishes.map((dish) => (
                    <Link key={dish.id} to={`/dish/${dish.id}`} className="dish-card">
                        <div className="dish-image">
                            <img src={dish.image} alt={dish.name} loading="lazy" />
                            <span className="dish-rating">⭐ {dish.rating}</span>
                        </div>
                        <div className="dish-content">
                            <h3 className="dish-name">{dish.name}</h3>
                            <div className="dish-meta">
                                <span>⏱ {dish.prepTimeMinutes + dish.cookTimeMinutes} phút</span>
                                <span>{dish.cuisine}</span>
                            </div>
                            <div className="dish-footer">
                                <span className="dish-price">{formatPrice(dish.caloriesPerServing * 150)}</span>
                                <span className="dish-add">+</span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default SectionHotDishes;
