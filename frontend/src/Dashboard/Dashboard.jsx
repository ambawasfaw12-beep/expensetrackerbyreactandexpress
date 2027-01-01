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
                    <Link to="/transaction">Transaction</Link>
                    <Link to="/goal">Goals</Link>
                    <Link to="/budget">Budget</Link>
                </nav>
            </aside>

            <main className="dashboard-content">
                <h1>Dashboard</h1>
                <div className="dashboard-container">

                    <section className="status-box income-box">
                        <h3>Income</h3>
                        <div className="amount">
                            <p>Amount: <span>1000birr</span> </p>
                        </div>
                    </section>

                    <section className="status-box expense-box">
                        <h3>Expense</h3>
                        <div className="amount">
                            <p>Amount: <span>1000birr</span> </p>
                        </div>
                    </section>

                    <section className="status-box budget-box">

                        <h3>Budget</h3>
                        <div className="amount">
                            <p>Amount: <span>1000birr</span> </p>
                        </div>
                    </section>

                    <section className="status-box chart-box">
                        <h3>Chart</h3>
                        <div className="amount">

                        </div>
                    </section>

                    <section className="status-box saving-box">

                        <h3>Saving</h3>
                        <div className="amount">
                            <p>Amount: <span>1000birr</span> </p>
                        </div>
                    </section>

                    <section className="status-box history-box">
                        <h3>History</h3>
                        <table>
                            <thead>
                                <tr>
                                    <th>Type</th>
                                    <th>Name</th>
                                    <th>Amount</th>
                                    <th>Date</th>
                                </tr>
                                <tbody>
                                    <tr>
                                        <td></td>
                                        <td></td>
                                        <td></td>
                                        <td></td>
                                    </tr>
                                </tbody>
                            </thead>
                        </table>
                    </section>

                </div>
            </main>
        </div>
    );
}
