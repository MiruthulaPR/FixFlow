
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

const ReportIssue = () => {
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("Wi-Fi");
    const [location, setLocation] = useState("");
    const [similarIssues, setSimilarIssues] = useState([]);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [checking, setChecking] = useState(false);

    const checkSimilarIssues = async () => {
        if (!title.trim() && !location.trim()) {
            setError("Enter a title or location to check similar issues.");
            return;
        }

        setError("");
        setMessage("");
        setChecking(true);

        try {
            const params = new URLSearchParams({
                title,
                category,
                location
            });

            const data = await api(`/duplicates?${params.toString()}`);

            setSimilarIssues(data.issues);

            setMessage(
                data.count > 0
                    ? `${data.count} possible similar issue(s) found.`
                    : "No similar issues found."
            );
        } catch (err) {
            setError(err.message);
        } finally {
            setChecking(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            await api("/issues", {
                method: "POST",
                body: JSON.stringify({
                    title,
                    description,
                    category,
                    location
                })
            });

            navigate("/dashboard");
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="form-page">
            <div className="form-card">
                <Link to="/dashboard">← Back to Dashboard</Link>

                <h1>Report a Campus Issue</h1>
                <p>Help us identify and resolve campus problems.</p>

                <form onSubmit={handleSubmit}>
                    <label>Issue title</label>
                    <input
                        type="text"
                        placeholder="e.g. Wi-Fi not working"
                        value={title}
                        onChange={(e) => {
                            setTitle(e.target.value);
                            setSimilarIssues([]);
                            setMessage("");
                        }}
                        required
                    />

                    <label>Description</label>
                    <textarea
                        placeholder="Describe the problem..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows="4"
                        required
                    />

                    <label>Category</label>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option>Wi-Fi</option>
                        <option>Classroom</option>
                        <option>Electrical</option>
                        <option>Water</option>
                        <option>Sanitation</option>
                        <option>Furniture</option>
                        <option>Other</option>
                    </select>

                    <label>Campus location</label>
                    <input
                        type="text"
                        placeholder="e.g. CS Block - Lab 2"
                        value={location}
                        onChange={(e) => {
                            setLocation(e.target.value);
                            setSimilarIssues([]);
                            setMessage("");
                        }}
                        required
                    />

                    <button
                        type="button"
                        className="secondary-button"
                        onClick={checkSimilarIssues}
                        disabled={checking}
                    >
                        {checking ? "Checking..." : "Check Similar Issues"}
                    </button>

                    {message && (
                        <p className="success-message">{message}</p>
                    )}

                    {similarIssues.length > 0 && (
                        <div className="similar-issues">
                            <h3>Possible Similar Issues</h3>

                            {similarIssues.map((issue) => (
                                <div key={issue._id} className="similar-item">
                                    <strong>{issue.title}</strong>
                                    <p>{issue.category} · {issue.location}</p>
                                    <span>Status: {issue.status}</span>
                                </div>
                            ))}

                            <p>
                                Your issue is not blocked. You can still submit
                                a new report if it describes a different problem.
                            </p>
                        </div>
                    )}

                    {error && <p className="error-message">{error}</p>}

                    <button type="submit">
                        Submit Issue
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ReportIssue;
