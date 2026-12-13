
import { useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "../AuthContext";
import CommentsSection from "../components/CommentsSection";

const AdminDashboard = () => {
    const { user, logout } = useAuth();

    const [dashboard, setDashboard] = useState(null);
    const [issues, setIssues] = useState([]);
    const [error, setError] = useState("");

    const fetchDashboard = async () => {
        try {
            const [dashboardData, issueData] = await Promise.all([
                api("/dashboard"),
                api("/issues")
            ]);

            setDashboard(dashboardData);
            setIssues(issueData.issues);
        } catch (err) {
            setError(err.message);
        }
    };

    useEffect(() => {
        fetchDashboard();
    }, []);

    const updateIssue = async (issueId, status, priority) => {
        try {
            await api(`/issues/${issueId}`, {
                method: "PUT",
                body: JSON.stringify({ status, priority })
            });

            fetchDashboard();
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="dashboard-page">
            <header className="navbar">
                <h2>FixFlow Admin</h2>

                <div className="nav-actions">
                    <span>Welcome, {user?.name}</span>
                    <button onClick={logout}>Logout</button>
                </div>
            </header>

            <main className="dashboard-container">
                <h1>Campus Pulse</h1>
                <p>Monitor campus issues and track community concerns.</p>

                {error && <p className="error-message">{error}</p>}

                {!dashboard ? (
                    <p>Loading dashboard...</p>
                ) : (
                    <>
                        <div className="stats-grid">
                            <div className="stat-card">
                                <h3>Total Issues</h3>
                                <strong>{dashboard.totalIssues}</strong>
                            </div>

                            <div className="stat-card">
                                <h3>Pending</h3>
                                <strong>{dashboard.statusCounts.pending}</strong>
                            </div>

                            <div className="stat-card">
                                <h3>In Progress</h3>
                                <strong>{dashboard.statusCounts.inProgress}</strong>
                            </div>

                            <div className="stat-card">
                                <h3>Resolved</h3>
                                <strong>{dashboard.statusCounts.resolved}</strong>
                            </div>
                        </div>

                        <div className="analytics-grid">
                            <section className="analytics-card">
                                <h2>Issues by Category</h2>
                                {dashboard.categoryCounts.map((item) => (
                                    <p key={item._id}>
                                        {item._id}: <strong>{item.count}</strong>
                                    </p>
                                ))}
                            </section>

                            <section className="analytics-card">
                                <h2>Issues by Location</h2>
                                {dashboard.locationCounts.map((item) => (
                                    <p key={item._id}>
                                        {item._id}: <strong>{item.count}</strong>
                                    </p>
                                ))}
                            </section>

                            <section className="analytics-card">
                                <h2>Most Supported Issues</h2>

                                {dashboard.topSupportedIssues.length === 0 ? (
                                    <p>No community support recorded yet.</p>
                                ) : (
                                    dashboard.topSupportedIssues.map((item) => (
                                        <p key={item.issue._id}>
                                            {item.issue.title}:{" "}
                                            <strong>{item.supportCount} supports</strong>
                                        </p>
                                    ))
                                )}
                            </section>
                        </div>
                    </>
                )}

                <section className="admin-issues">
                    <h2>Manage Campus Issues</h2>

                    {issues.map((issue) => (
                        <div className="admin-issue-card" key={issue._id}>
                            <h3>{issue.title}</h3>
                            <p>{issue.description}</p>
                            <p>Category: {issue.category}</p>
                            <p>Location: {issue.location}</p>

                            <div className="admin-controls">
                                <label>
                                    Status
                                    <select
                                        value={issue.status}
                                        onChange={(e) =>
                                            updateIssue(
                                                issue._id,
                                                e.target.value,
                                                issue.priority
                                            )
                                        }
                                    >
                                        <option>Pending</option>
                                        <option>In Progress</option>
                                        <option>Resolved</option>
                                    </select>
                                </label>

                                <label>
                                    Priority
                                    <select
                                        value={issue.priority}
                                        onChange={(e) =>
                                            updateIssue(
                                                issue._id,
                                                issue.status,
                                                e.target.value
                                            )
                                        }
                                    >
                                        <option>Low</option>
                                        <option>Medium</option>
                                        <option>High</option>
                                    </select>
                                </label>
                            </div>

                            <CommentsSection issueId={issue._id} />
                        </div>
                    ))}
                </section>
            </main>
        </div>
    );
};

export default AdminDashboard;
