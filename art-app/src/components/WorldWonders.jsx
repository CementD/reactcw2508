import { Routes, Route, Link } from "react-router-dom";

function Pyramid() {
    return (
        <div className="wonder">
            <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Great_Pyramid_of_Giza_-_Pyramid_of_Khufu.jpg/500px-Great_Pyramid_of_Giza_-_Pyramid_of_Khufu.jpg"
                alt="wonder1"
            />
            <p>
                Great Pyramid of Giza, in Giza, Egypt, the earliest of the wonders to be completed, as well as the only one that remains to the modern day.
            </p>
        </div>
    );
}

function Colossus() {
    return (
        <>
            <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Colossus_of_Rhodes_by_Ferdinand_Knab_%281886%29_cropped.png/375px-Colossus_of_Rhodes_by_Ferdinand_Knab_%281886%29_cropped.png"
                alt="wonder2"
            />
            <p>Colossus of Rhodes, in the city of Rhodes, Greece.</p>
        </>
    );
}

function Gardens() {
    return (
        <div className="wonder">
            <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Hanging_Gardens_of_Babylon.jpg/525px-Hanging_Gardens_of_Babylon.jpg"
                alt="wonder3"
            />
            <p>
                Hanging Gardens of Babylon, in Babylon, near modern Hillah, Iraq; or Nineveh, Mosul, Iraq.
            </p>
        </div>
    );
}

function Lighthouse() {
    return (
        <div className="wonder">
            <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Lighthouse_-_Thiersch.png/500px-Lighthouse_-_Thiersch.png"
                alt="wonder4"
            />
            <p>Lighthouse of Alexandria, in Alexandria, Egypt.</p>
        </div>
    );
}

function Mausoleum() {
    return (
        <div className="wonder">
            <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Mausoleum_at_Halicarnassus_at_the_Bodrum_Museum_of_Underwater_Archaeology.jpg/500px-Mausoleum_at_Halicarnassus_at_the_Bodrum_Museum_of_Underwater_Archaeology.jpg"
                alt="wonder5"
            />
            <p>
                Mausoleum at Halicarnassus, in Halicarnassus, modern Turkey.
            </p>
        </div>
    );
}

function Statue() {
    return (
        <div className="wonder">
            <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Le_Jupiter_Olympien_ou_l%27art_de_la_sculpture_antique.jpg/500px-Le_Jupiter_Olympien_ou_l%27art_de_la_sculpture_antique.jpg"
                alt="wonder6"
            />
            <p>Statue of Zeus at Olympia, in Olympia, Greece.</p>
        </div>
    );
}

function Temple() {
    return (
        <div className="wonder">
            <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Temple_of_Artemis.jpg/500px-Temple_of_Artemis.jpg"
                alt="wonder7"
            />
            <p>
                Temple of Artemis at Ephesus, near modern Selçuk, Turkey.
            </p>
        </div>
    );
}

export default function WorldWonders() {
    return (
        <div>
            <h1>Seven Wonders of the Ancient World</h1>
            <nav>
                <Link to="pyramid">Great Pyramid of Giza</Link>
                <Link to="colossus">Colossus of Rhodes</Link>
                <Link to="gardens">Hanging Gardens of Babylon</Link>
                <Link to="lighthouse">Lighthouse of Alexandria</Link>
                <Link to="mausoleum">Mausoleum at Halicarnassus</Link>
                <Link to="statue">Statue of Zeus</Link>
                <Link to="temple">Temple of Artemis</Link>
            </nav>

            <Routes>
                <Route path="pyramid" element={<Pyramid />} />
                <Route path="colossus" element={<Colossus />} />
                <Route path="gardens" element={<Gardens />} />
                <Route path="lighthouse" element={<Lighthouse />} />
                <Route path="mausoleum" element={<Mausoleum />} />
                <Route path="statue" element={<Statue />} />
                <Route path="temple" element={<Temple />} />
            </Routes>
        </div>
    );
}
