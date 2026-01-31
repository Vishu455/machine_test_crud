import { useState } from "react";
import API from "../app/axiosInstance";

const TaskForm = ({ refresh }) => {
    const [title, setTitle] = useState("");
    const submitHandler = async (e) => {
        e.preventDefault();
        if (!title) return;
        await API.post("/tasks", { title, description: title, status: "Pending" });
        setTitle("");
        refresh();
    };

    return (
        <form onSubmit={submitHandler}>
            <input
                placeholder="Task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <button>Add</button>
        </form>
    );
};

export default TaskForm; 