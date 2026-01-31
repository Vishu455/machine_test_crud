import { useEffect, useState } from "react";

import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import API from "./app/axiosInstance";
function App() {
  const [tasks, setTasks] = useState([]);
  const fetchTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };
  useEffect(() => {
    fetchTasks();
  }, []);
  return (
    <>
      <div className="app-container">
      <h2 className="app-title"> Task Manager</h2>
      <TaskForm refresh={fetchTasks} />
      <TaskList tasks={tasks} refresh={fetchTasks} />
    </div>

    </>
  );
}
export default App;
