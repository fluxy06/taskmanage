import React from "react";
import './hero-section.css';
import { CubeScene } from "../../elements/cube/cubeScene";


const HeroSection: React.FC = () => {
    return (
        <section className="hero-section">
            <div className="hero-info-block">
                <h1>Управляй задачами вместе с STM</h1>
                <p>Open source kanban доска.</p>
                <button></button>
                <button></button>
            </div>
            <div className="hero-cube">
                    <CubeScene
                        width={450}
                        height={450}
                        style={{ position: "relative", margin: "0 auto" }}
                        />
            </div>
        </section>
    );
}

export default HeroSection;