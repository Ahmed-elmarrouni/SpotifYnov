import React from 'react';
import { Activity, Play, Users, TrendingUp } from 'lucide-react';

const Dashboard = () => {
    return (
        <div className="page-content">
            <h1><TrendingUp /> Dashboard & Real-Time</h1>

            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-header">
                        <span>Active Users</span>
                        <Users size={18} />
                    </div>
                    <div className="big-number">1,245</div>
                    <div className="sub-text" style={{ color: '#22c55e' }}>● 12% increase vs yesterday</div>
                </div>

                <div className="stat-card">
                    <div className="stat-header">
                        <span>Total Plays Today</span>
                        <Play size={18} />
                    </div>
                    <div className="big-number">8,540</div>
                    <div className="sub-text">Most active time: 18:00</div>
                </div>

                <div className="stat-card">
                    <div className="stat-header">
                        <span>Server Status</span>
                        <Activity size={18} />
                    </div>
                    <div className="big-number">Healthy</div>
                    <div className="sub-text">Redis Latency: 2ms</div>
                </div>
            </div>

            <div className="card">
                <h2>Top 10 Leaderboard (Redis)</h2>
                <div className="table-container">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Rank</th>
                                <th>Track Title</th>
                                <th>Artist</th>
                                <th>Plays</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>#1</td>
                                <td>Tetouan Vibes</td>
                                <td>Ahmed El Marrouni</td>
                                <td>1,204</td>
                            </tr>
                            <tr>
                                <td>#2</td>
                                <td>Night Drive</td>
                                <td>Hamza Assad</td>
                                <td>984</td>
                            </tr>
                            <tr>
                                <td>#3</td>
                                <td>Snow</td>
                                <td>Jinan Elmerrouni</td>
                                <td>856</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;