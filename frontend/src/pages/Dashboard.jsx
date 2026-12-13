
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../AuthContext";
import CommentsSection from "../components/CommentsSection";

const Dashboard = () => {
    const { user, logout } = useAuth();

    const [issues, setIssues] = useState([]);
    const [supportCounts, setSupportCounts] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchIssues = async () => {
        try {
            const data = await api("/issues");

            setIssues(data.issues);

            const counts = {};

            await Promise.all(
                data.issues.map(async (issue) => {
                    const supportData = await api(`/support/${issue._id}`);
                    counts[issue._id] = supportData.supportCount;
                })
            );

            setSupportCounts(counts);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchIssues();
    }, []);

    const handleSupport = async (issueId) => {
        try {
            await api(`/support/${issueId}`, {
                method: "POST"
            });

            await fetchIssues();
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="dashboard-page">
            <header className="navbar">
                <h2>FixFlow</h2>

                <div className="nav-actions">
                    <span>Welcome, {user?.name}</span>
                    <button onClick={logout}>Logout</button>
                </div>
            </header>

            <main className="dashboard-container">
                <div className="dashboard-heading">
                    <div>
                        <h1>Campus Issues</h1>
                        <p>
                            Together, we can make our campus better.
                        </p>
                    </div>

                    <Link to="/report" className="primary-link">
                        + Report an Issue
                    </Link>
                </div>

                {error && <p className="error-message">{error}</p>}

                {loading ? (
                    <p>Loading campus issues...</p>
                ) : issues.length === 0 ? (
                    <p>No issues reported yet.</p>
                ) : (
                    <div className="issue-grid">
                        {issues.map((issue) => (
                            <div className="issue-card" key={issue._id}>
                                <div className="issue-card-top">
                                    <span className="category-tag">
                                        {issue.category}
                                    </span>

                                    <span className={`status-tag ${issue.status.toLowerCase().replace(" ", "-")}`}>
                                        {issue.status}
                                    </span>
                                </div>

                                <h3>{issue.title}</h3>

                                <p>{issue.description}</p>

                                <div className="issue-details">
                                    <span>Location: {issue.location}</span>
                                    <span>Priority: {issue.priority}</span>
                                </div>

                                <div className="issue-card-bottom">
                                    <span>
                                        {supportCounts[issue._id] ?? 0} supports
                                    </span>

                                    <button
                                        onClick={() => handleSupport(issue._id)}
                                    >
                                        Support
                                    </button>
                                </div>

                                <CommentsSection issueId={issue._id} />
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
};

export default Dashboard;
