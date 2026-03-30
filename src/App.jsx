import { useState } from "react";
import Container from "./components/Container";
import EmptyState from "./components/EmptyState";
import Footer from "./components/Footer";
import Form from "./components/Form";
import Header from "./components/Header";
import Task from "./components/Task";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState([]);

  function updateStatus(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, isComplete: !task.isComplete } : task,
      ),
    );
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function clearCompleted() {
    setTasks(tasks.filter((task) => !task.isComplete));
  }

  return (
    <Container>
      <Header />
      <Form tasks={tasks} setTasks={setTasks} />
      <TaskList>
        {tasks.map((task) => (
          <Task
            task={task}
            key={task.id}
            deleteTask={deleteTask}
            statusUpdate={updateStatus}
            setTasks={setTasks}
            tasks={tasks}
          />
        ))}
      </TaskList>
      {tasks.length === 0 && <EmptyState />}

      <Footer tasks={tasks} clearCompleted={clearCompleted} />
    </Container>
  );
}

export default App;
