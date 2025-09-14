import React from "react";
import "../static/SectionWelcome.css"
import { Link } from "react-router-dom";
const SectionWelcome = () => {
    return (
        <div className="section-container">
            <div className="box">
                <div className="row1">
                    <h1>Chào Mừng Đến Nhà Ăn Ngon</h1>
                </div>
                <div className="row2">
                    <h2>Trải ghiệm ẩm thực tuyệt vời với những món ăn được chế biến từ nguyên liệu tươi ngon nhất</h2>
                </div>
                <div className="row3">
                    <div className="text-content">
                        <Link to="/menu">Khám Phá Thực Đơn</Link>
                    </div>
                </div>
            </div>
      </div>  
    );
};
export default SectionWelcome;