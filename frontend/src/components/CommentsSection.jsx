
import { useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "../AuthContext";

const CommentsSection = ({ issueId }) => {
    const { user } = useAuth();

    const [comments, setComments] = useState([]);
    const [text, setText] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [editText, setEditText] = useState("");
    const [error, setError] = useState("");

    const fetchComments = async () => {
        try {
            const data = await api(`/comments/${issueId}`);
            setComments(data.comments);
        } catch (err) {
            setError(err.message);
        }
    };

    useEffect(() => {
        fetchComments();
    }, [issueId]);

    const addComment = async (e) => {
        e.preventDefault();

        try {
            await api(`/comments/${issueId}`, {
                method: "POST",
                body: JSON.stringify({ text })
            });

            setText("");
            setError("");
            fetchComments();
        } catch (err) {
            setError(err.message);
        }
    };

    const updateComment = async (commentId) => {
        try {
            await api(`/comments/${commentId}`, {
                method: "PUT",
                body: JSON.stringify({ text: editText })
            });

            setEditingId(null);
            setError("");
            fetchComments();
        } catch (err) {
            setError(err.message);
        }
    };

    const deleteComment = async (commentId) => {
        if (!window.confirm("Delete this comment?")) return;

        try {
            await api(`/comments/${commentId}`, {
                method: "DELETE"
            });

            setError("");
            fetchComments();
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <section className="comments-section">
            <h3>Community Discussion</h3>

            {user?.role === "student" && (
                <form onSubmit={addComment}>
                    <textarea
                        placeholder="Share your experience with this issue..."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        required
                        maxLength={1000}
                        rows="3"
                    />

                    <button type="submit">Add Comment</button>
                </form>
            )}

            {error && <p className="error-message">{error}</p>}

            <div className="comments-list">
                {comments.length === 0 ? (
                    <p>No comments yet. Start the discussion!</p>
                ) : (
                    comments.map((comment) => (
                        <div className="comment-card" key={comment.id}>
                            <strong>
                                {user?.role === "admin" &&
                                typeof comment.author === "object"
                                    ? comment.author.name
                                    : "Anonymous Student"}
                            </strong>

                            {user?.role === "admin" &&
                                typeof comment.author === "object" && (
                                    <p>{comment.author.email}</p>
                                )}

                            {editingId === comment.id ? (
                                <>
                                    <textarea
                                        value={editText}
                                        onChange={(e) =>
                                            setEditText(e.target.value)
                                        }
                                    />

                                    <button
                                        onClick={() =>
                                            updateComment(comment.id)
                                        }
                                    >
                                        Save
                                    </button>

                                    <button
                                        onClick={() => setEditingId(null)}
                                    >
                                        Cancel
                                    </button>
                                </>
                            ) : (
                                <p>{comment.text}</p>
                            )}

                            {comment.canEdit && (
                                <button
                                    onClick={() => {
                                        setEditingId(comment.id);
                                        setEditText(comment.text);
                                    }}
                                >
                                    Edit
                                </button>
                            )}

                            {(comment.canEdit || user?.role === "admin") && (
                                <button
                                    onClick={() =>
                                        deleteComment(comment.id)
                                    }
                                >
                                    Delete
                                </button>
                            )}
                        </div>
                    ))
                )}
            </div>
        </section>
    );
};

export default CommentsSection;
