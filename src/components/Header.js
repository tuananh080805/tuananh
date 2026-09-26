import React, { useState } from "react";
import "../static/Header.css";
import { NavLink, Link } from "react-router-dom";

const links = [
    { to: "/", label: "Trang Chủ" },
    { to: "/menu", label: "Thực Đơn" },
    { to: "/offers", label: "Giỏ Hàng" },
    { to: "/contact", label: "Đơn Hàng" },
];

const Heading = () => {
    const [open, setOpen] = useState(false);
    return (
        <header className="header">
            <div className="header-inner">
                <Link to="/" className="logo">
                    <span className="logo-icon">🍽️</span>
                    <span className="logo-text">Nhà Ăn Ngon</span>
                </Link>

                <nav className={`nav ${open ? "open" : ""}`}>
                    {links.map((l) => (
                        <NavLink key={l.to} to={l.to} end onClick={() => setOpen(false)}>
                            {l.label}
                        </NavLink>
                    ))}
                    <Link to="/login" className="btn-login" onClick={() => setOpen(false)}>
                        Đăng Nhập
                    </Link>
                </nav>

                <button className="burger" aria-label="Mở menu" onClick={() => setOpen(!open)}>
                    {open ? "✕" : "☰"}
                </button>
            </div>
        </header>
    );
};

export default Heading;
