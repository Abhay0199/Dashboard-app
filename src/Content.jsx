import React from "react";
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
    BarChart, Bar, PieChart, Pie, Cell
} from "recharts";
import "./Content.css";

const userData = [
    { name: "Jan", users: 400 },
    { name: "Feb", users: 600 },
    { name: "Mar", users: 800 },
];

const revenueData = [
    { month: "Jan", revenue: 2400 },
    { month: "Feb", revenue: 3200 },
    { month: "Mar", revenue: 4100 },
];

const guidanceData = [
    { name: "Completed", value: 25 },
    { name: "Upcoming", value: 5 },
];

const COLORS = ["#0088FE", "#FFBB28"];

function Content() {
    return (
        <div className="content">
            <div className="grid">
                {/* 1. User Growth Graph */}
                <div className="card">
                    <h3>📊 User Growth</h3>
                    <LineChart width={250} height={150} data={userData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="users" stroke="#8884d8" strokeWidth={2} />
                    </LineChart>
                </div>

                {/* 2. Revenue Analytics */}
                <div className="card">
                    <h3>📈 Revenue</h3>
                    <BarChart width={250} height={150} data={revenueData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="revenue" fill="#82ca9d" />
                    </BarChart>
                </div>

                {/* 3. Reports Summary */}
                <div className="card">
                    <h3>📑 Reports</h3>
                    <ul>
                        <li>Latest reports generated: <strong>12</strong></li>
                        <li>Pending approvals: <strong>3</strong></li>
                    </ul>
                </div>

                {/* 4. Career Guidance Stats (Pie Chart) */}
                <div className="card">
                    <h3>🎯 Career Guidance</h3>
                    <PieChart width={250} height={150}>
                        <Pie
                            data={guidanceData}
                            cx={120}
                            cy={70}
                            innerRadius={40}
                            outerRadius={60}
                            fill="#8884d8"
                            dataKey="value"
                            label
                        >
                            {guidanceData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                    </PieChart>
                </div>

                {/* 5. Jobs Overview */}
                <div className="card">
                    <h3>💼 Jobs</h3>
                    <p>Active job postings: <strong>48</strong></p>
                    <p>Applications received: <strong>320</strong></p>
                </div>

                {/* 6. Internships Data */}
                <div className="card">
                    <h3>📚 Internships</h3>
                    <p>Available internships: <strong>15</strong></p>
                    <p>Students applied: <strong>120</strong></p>
                </div>

                {/* 7. Settings Insights */}
                <div className="card">
                    <h3>⚙️ Settings</h3>
                    <p>Profile completeness: <strong>85%</strong></p>
                    <p>Notifications enabled: <strong>Yes</strong></p>
                </div>

                {/* 8. Notifications */}
                <div className="card">
                    <h3>🔔 Notifications</h3>
                    <p>Unread: <strong>7</strong></p>
                    <p>Recent: <strong>New job alert</strong></p>
                </div>

                {/* 9. Profile Analytics */}
                <div className="card">
                    <h3>👤 Profile</h3>
                    <p>Profile views: <strong>210</strong></p>
                    <p>Connections: <strong>58</strong></p>
                </div>
            </div>
        </div>
    );
}

export default Content;