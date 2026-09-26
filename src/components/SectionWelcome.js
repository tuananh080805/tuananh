import React from "react";
import "../static/SectionWelcome.css";
import { Link } from "react-router-dom";

const SectionWelcome = () => {
    return (
        <section className="hero">
            <div className="hero-card">
                <div className="hero-text">
                    <span className="hero-badge">🔥 Tươi ngon mỗi ngày</span>
                    <h1>Chào Mừng Đến <span>Nhà Ăn Ngon</span></h1>
                    <p>
                        Trải nghiệm ẩm thực tuyệt vời với những món ăn được chế biến
                        từ nguyên liệu tươi ngon nhất.
                    </p>
                    <div className="hero-actions">
                        <Link to="/menu" className="btn-primary">Khám Phá Thực Đơn</Link>
                        <Link to="/offers" className="btn-ghost">Đặt Món Ngay →</Link>
                    </div>
                </div>
                <div className="hero-art" aria-hidden="true">
                    <span className="plate">🍜</span>
                    <span className="float f1">🥗</span>
                    <span className="float f2">🍤</span>
                    <span className="float f3">🍰</span>
                </div>
            </div>
        </section>
    );
};

export default SectionWelcome;
