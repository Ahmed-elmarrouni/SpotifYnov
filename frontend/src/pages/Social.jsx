import React from 'react';
import { Users, Heart, UserPlus, Music, Zap, TrendingUp } from 'lucide-react';

const Social = () => {
    // Mock Data for Recommendations
    const recommendations = [
        { id: 1, title: "Rock Anthem", artist: "The Scorpions", reason: "Listened by Karim & Omar" },
        { id: 2, title: "Jazz Cafe", artist: "Blue Note Trio", reason: "Listened by Salma" },
        { id: 3, title: "Synthwave City", artist: "Neon Rider", reason: "Listened by Mehdi" },
    ];

    // Mock Data for Friends/Community
    const influencers = [
        { id: 1, name: "Sarah Connor", followers: 1205, status: "Follows you" },
        { id: 2, name: "John Doe", followers: 850, status: "New account" },
    ];

    return (
        <div className="page-content">
            <h1><Users /> Social Graph (Neo4j)</h1>

            {/* Top Stats Row */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-header">Following</div>
                    <div className="big-number">62</div>
                    <div className="sub-text">People you follow</div>
                </div>
                <div className="stat-card">
                    <div className="stat-header">Followers</div>
                    <div className="big-number">150</div>
                    <div className="sub-text" style={{ color: '#22c55e' }}>+5 new this week</div>
                </div>
                <div className="stat-card">
                    <div className="stat-header">Influence Score</div>
                    <div className="big-number" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        85 <Zap size={24} color="#eab308" fill="#eab308" />
                    </div>
                    <div className="sub-text">Based on graph centrality</div>
                </div>
            </div>

            <div className="card-grid">

                {/* Recommendations Card */}
                <div className="card">
                    <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Heart size={20} color="#ef4444" /> Music Recommendations
                    </h2>
                    <p className="sub-text" style={{ marginBottom: '20px' }}>
                        Tracks your friends are listening to (collaborative filtering)
                    </p>

                    {recommendations.map((rec) => (
                        <div key={rec.id} className="list-item">
                            <div className="icon-box" style={{ marginBottom: 0, background: '#fee2e2', color: '#ef4444' }}>
                                <Music size={18} />
                            </div>
                            <div>
                                <div style={{ fontWeight: 600, fontSize: '15px' }}>{rec.title}</div>
                                <div style={{ fontSize: '13px', color: '#666' }}>{rec.artist}</div>
                                <div style={{ fontSize: '12px', color: '#2563eb', marginTop: '2px' }}>
                                    ↳ {rec.reason}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Network & Community Card */}
                <div className="card">
                    <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <UserPlus size={20} color="#2563eb" /> Suggested Connections
                    </h2>
                    <p className="sub-text" style={{ marginBottom: '20px' }}>
                        People in your "Social Triangle"
                    </p>

                    {influencers.map((person) => (
                        <div key={person.id} className="list-item">
                            <div className="icon-box" style={{ marginBottom: 0, borderRadius: '50%' }}>
                                <Users size={18} />
                            </div>
                            <div style={{ flex: 1 }}>
                                <div style={{ fontWeight: 600, fontSize: '15px' }}>{person.name}</div>
                                <div style={{ fontSize: '12px', color: '#666' }}>
                                    {person.followers} followers • {person.status}
                                </div>
                            </div>
                            <button style={{
                                padding: '6px 12px',
                                border: '1px solid #e5e7eb',
                                background: 'white',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontSize: '12px',
                                fontWeight: 500
                            }}>
                                Follow
                            </button>
                        </div>
                    ))}

                    <div style={{ marginTop: '20px', padding: '12px', background: '#f8f9fa', borderRadius: '6px', fontSize: '13px', color: '#666' }}>
                        <TrendingUp size={14} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
                        <strong>Trend:</strong> Rap & Electro are popular in your network this week.
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Social;