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
  console.log(tasks);

  return (
    <Container>
      <Header />
      <Form tasks={tasks} setTasks={setTasks} />
      <TaskList>
        <Task />
      </TaskList>
      <EmptyState />
      <Footer />
    </Container>
  );
}

export default App;
