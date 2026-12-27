import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import logo from "../assets/image.png";
import "./Dashboard.css";

export default function Dashboard() {
    return (
        <div className="dashboard-layout">
            <aside className="sidebar">
                <Link to="/dashboard" className="brand">
                    <img src={logo} alt="FinSet logo" />
                    <span>FinSet</span>
                </Link>

                <nav>
                    <Link to="/dashboard">Dashboard</Link>
                    <Link to="/analytics">Analytics</Link>
                    <Link to="/goal">Goals</Link>
                    <Link to="/budget">Budget</Link>
                </nav>
            </aside>

            <main className="dashboard-content">
            </main>
        </div>
    );
}
