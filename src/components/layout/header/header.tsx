import React from "react";
import './header.css';

const Header: React.FC = () => {
    return (
        <header className="header">
            <h1 className="logo">STM</h1>
            <div className="header-right-section">
                    <button className="input-button">Войти</button>
                    <button className="reg-button">Авторизация</button>
            </div>
        </header>
    )
}

export default Header;