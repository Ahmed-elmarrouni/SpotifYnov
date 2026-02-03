import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Disc, History, Users, BarChart2 } from 'lucide-react';

const Sidebar = () => {
    return (
        <div className="sidebar">
            <div className="logo">SpotifYnov</div>
            <nav>
                <Link to="/" className="nav-item">
                    <Home size={20} /> Dashboard
                </Link>
                <Link to="/catalogue" className="nav-item">
                    <Disc size={20} /> Catalogue (Mongo)
                </Link>
                <Link to="/history" className="nav-item">
                    <History size={20} /> History (Cassandra)
                </Link>
                <Link to="/social" className="nav-item">
                    <Users size={20} /> Social (Neo4j)
                </Link>
                <Link to="/stats" className="nav-item">
                    <BarChart2 size={20} /> Real-Time (Redis)
                </Link>
            </nav>
        </div>
    );
};

export default Sidebar;