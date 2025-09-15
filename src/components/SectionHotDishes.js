import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../static/SectionHotDishes.css"



const SectionHotDishes = () => {
    const [hotDishes, setHotDishes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const HandlePost = async () => {
        try {
            const res = await fetch("url",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json", // gửi JSON
                    },
                    body: JSON.stringify({
                        name: "ChatGPT",
                        age: 25,
                    }),
                }
            );
            const data = await res.json();
            console.log(data);

        }
        catch (error) {
            console.error("Error:", error);
        }
    };

    const HandleGet = async () => {
        try {
            const res = await fetch("url");
            const data = await res.json();
            return data;
        }
        catch (error) {
            console.error("Error:", error);
        }
    };

    useEffect(() => {
        fetch("https://dummyjson.com/products?limit=3")// thay url vao day
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Network response was not ok");
                }
                return response.json();
            })
            .then((data) => {
                setHotDishes(data.products);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching hot dishes:", error);
                setError(error);
                setLoading(false);
            });
    }, []); 

    if (loading) return <div>Đang tải...</div>;
    if (error) return <div>Lỗi: {error.message}</div>;

    return (
        <div className="hotdishes-container">
            <div className="box">
                <div className="box1">
                <div className="title">Món Ăn Nổi Bật Hôm Nay</div>
            </div>
            <div className="box2">
                {hotDishes.map((dish) => (
                    <div key={dish.id} className="hotdish-item">
                        <Link to={`/dish/${dish.id}`}>
                            <div className="dish-image">
                                🍖
                            </div>
                            <div className="dish-content">
                                <div className="dish-name">{dish.name}Tên món ăn</div>
                                <div className="dish-price">Giá tiền: {dish.price}₫</div>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>
            </div>
            
        </div>
    );
};

export default SectionHotDishes;
