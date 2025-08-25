import { Routes, Route, Link } from "react-router-dom";
import '../App.css'

function Biography() {
    return (
        <>
            <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Michelangelo_Daniele_da_Volterra_%28dettaglio%29.jpg/500px-Michelangelo_Daniele_da_Volterra_%28dettaglio%29.jpg"
                alt="artist"
            />
            <p>
                Michelangelo di Lodovico Buonarroti Simoni (6 March 1475 – 18 February 1564), known mononymously as Michelangelo, was an Italian sculptor, painter, architect, and poet of the High Renaissance. Born in Florence, his work was inspired by classical antiquity and influenced Western art. He created works like the Pietà and David and painted the Sistine Chapel ceiling.
            </p>
        </>
    );
}

function Masterpiece() {
    return (
        <>
            <img
                src="https://res.cloudinary.com/aenetworks/image/upload/c_fill,ar_2,w_3840,h_1920,g_auto/dpr_auto/f_auto/q_auto:eco/v1/hith-sistine-chape-2?_a=BAVAZGDX0"
                alt="masterpiece"
                style={{
                    width: "700px"
                }}
            />
            <p>The Creation of Adam</p>
        </>
    );
}

function Gallery() {
    return (
        <div className="gallery">
            <div>
                <img
                    src="https://i0.wp.com/blog.artsper.com/wp-content/uploads/2022/06/2.jpg?resize=768%2C1050&ssl=1"
                    alt="painting1"
                />
                <p>The Torment of Saint Anthony</p>
            </div>
            <div>
                <img
                    src="https://i0.wp.com/blog.artsper.com/wp-content/uploads/2022/06/1.jpg?w=1280&ssl=1"
                    alt="painting2"
                />
                <p>Dono Tondi</p>
            </div>
            <div>
                <img
                    src="https://res.cloudinary.com/aenetworks/image/upload/c_fill,ar_2,w_3840,h_1920,g_auto/dpr_auto/f_auto/q_auto:eco/v1/hith-sistine-chape-2?_a=BAVAZGDX0"
                    alt="painting3"
                />
                <p>The Creation of Adam</p>
            </div>
            <div>
                <img
                    src="https://i0.wp.com/blog.artsper.com/wp-content/uploads/2022/06/4-1.jpg?w=600&ssl=1"
                    alt="painting4"
                />
                <p>The Last Judgment</p>
            </div>
            <div>
                <img
                    src="https://i0.wp.com/blog.artsper.com/wp-content/uploads/2022/06/3.jpg?w=894&ssl=1"
                    alt="painting5"
                />
                <p>The Crucifixion of St. Peter</p>
            </div>
        </div>
    );
}

export default function Artist() {
    return (
        <div>
            <h1>Famous artist Michelangelo</h1>
            <nav>
                <Link to="bio">Biography</Link> |{" "}
                <Link to="masterpiece">Most famous painting</Link> |{" "}
                <Link to="gallery">Gallery</Link>
            </nav>
            <Routes>
                <Route path="bio" element={<Biography />} />
                <Route path="masterpiece" element={<Masterpiece />} />
                <Route path="gallery" element={<Gallery />} />
            </Routes>
        </div>
    );
}
