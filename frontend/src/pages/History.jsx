import React from 'react';

const History = () => {
    // Mock data
    const history = [
        { id: 1, track: "Hello World", time: "10:00 AM", device: "Mobile" },
        { id: 2, track: "Stack Overflow", time: "10:05 AM", device: "Desktop" },
        { id: 3, track: "Intro", time: "11:30 AM", device: "Mobile" },
    ];

    return (
        <div className="page-content">
            <h1>Listening History (Cassandra)</h1>
            <table className="data-table">
                <thead>
                    <tr>
                        <th>Track</th>
                        <th>Time</th>
                        <th>Device</th>
                    </tr>
                </thead>
                <tbody>
                    {history.map((h) => (
                        <tr key={h.id}>
                            <td>{h.track}</td>
                            <td>{h.time}</td>
                            <td>{h.device}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default History;