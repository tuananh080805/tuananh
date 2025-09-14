import React from 'react';
import "../static/Header.css"
import { Link } from "react-router-dom";
const Heading = () => {
    return (
        <div className="header-container">
            <div className="box">
                <div className="logo">
                 <p className="icon">🍽️</p>
                 <p className="text-icon">Nhà Ăn Ngon</p>
            </div>

            <div className="menu-content">
                <div className="content">
                    <Link to="/">Trang Chủ</Link>
                </div>
                <div className="content">
                    <Link to="/menu">Thực Đơn</Link>
                </div>
                <div className="content">
                    <Link to="/offers">Giỏ Hàng</Link>
                </div>
                <div className="content">
                    <Link to="/contact">Đơn Hàng</Link>
                </div>
            </div>
            </div>
            
            
            <div className="login">
                <Link to="/login">Đăng Nhập</Link>
            </div>
        </div>
    );
};

export default Heading;
