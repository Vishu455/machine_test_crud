import API from "../app/axiosInstance";

const TaskList = ({ tasks, refresh }) => {
    const updateStatus = async (id, status) => {
        // await fetch(`http://localhost:5000/api/tasks/${id}`, {
        //     method: "PUT",
        //     headers: { "Content-Type": "application/json" },
        //     body: JSON.stringify({ status })
        // });
        await API.put(`/tasks/${id}`, { status })
        refresh();
    };

    const deleteTask = async (id) => {
        // await fetch(`http://localhost:5000/api/tasks/${id}`, {
        //     method: "DELETE"
        // });
        await API.delete(`/tasks/${id}`)
        refresh();
    };

    console.log(tasks)

    return (
        <ul>
            {tasks.map(task => (
                <li key={task._id}>
                    {task.title} - {task.status}
                    <button onClick={() => updateStatus(task._id, "Completed")}>
                        Complete
                    </button>
                    <button onClick={() => deleteTask(task._id)}>Delete</button>
                </li>
            ))}
        </ul>
    );
};
export default TaskList;
