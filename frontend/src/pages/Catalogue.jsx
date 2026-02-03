import React from 'react';

const Catalogue = () => {
    // Mock data for now (will replace with API later)
    const albums = [
        { id: 1, title: "Tetouan Vibes", artist: "Ahmed El Marrouni", year: 2024 },
        { id: 2, title: "Casablanca Drill", artist: "Hamza Assad", year: 2023 },
        { id: 3, title: "Copenhagen Nights", artist: "Jinan Elmerrouni", year: 2023 },
    ];

    return (
        <div className="page-content">
            <h1>Music Catalogue (MongoDB)</h1>
            <div className="card-grid">
                {albums.map((album) => (
                    <div key={album.id} className="card">
                        <div className="card-img">🎵</div>
                        <h3>{album.title}</h3>
                        <p>{album.artist}</p>
                        <span className="badge">{album.year}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Catalogue;