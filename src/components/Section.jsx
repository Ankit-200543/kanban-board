import React, { useEffect, useState } from "react";
import taskData from "../constants/taskData";
import AddTask from "./AddTask";

const Section = (props) => {
  const [tasks, setTasks] = useState([]);
  const [draggedTaskId, setDraggedTaskId] = useState("");
  const [activeColumn, setActiveColumn] = useState("");
  const [editTask, setEditTask] = useState(null);

  const todoTasks = tasks.filter((task) => task.status === "todo");

  const progressTasks = tasks.filter((task) => task.status === "progress");

  const doneTasks = tasks.filter((task) => task.status === "done");

  const handleDragOver = (e, columnId) => {
    e.preventDefault();
    setActiveColumn(columnId);
  };

  const handleDragLeave = () => {
    setActiveColumn("");
  };

  const handleDrop = (e, columnId) => {
    e.preventDefault();

    setActiveColumn("");

    const updatedTasks = tasks.map((task) => {
      if (task.id === draggedTaskId) {
        return {
          ...task,
          status: columnId,
        };
      }

      return task;
    });

    setTasks(updatedTasks);
  };

  const handleDelete = (id) => {
    const filteredTasks = tasks.filter((task) => task.id !== id);

    setTasks(filteredTasks);
  };

  const handleEdit = (task) => {
    setEditTask(task);

    props.setShowAdd(true);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }, 500);

    return () => clearTimeout(timer);
  }, [tasks]);

  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem("tasks"));

    if (storedTasks?.length) {
      setTasks(storedTasks);
    } else {
      setTasks(taskData);
    }
  }, []);

  const renderTasks = (taskList) => {
    return taskList.map((task) => {
      return (
        <div
          key={task.id}
          draggable
          className="task"
          onDragStart={() => setDraggedTaskId(task.id)}
          onDragEnd={() => setDraggedTaskId("")}
        >
          <h2>{task.taskheading}</h2>

          <p>{task.taskdescription}</p>

          <div className="task-btns">
            <button onClick={() => handleEdit(task)}>Edit</button>
            <button onClick={() => handleDelete(task.id)}>Delete</button>
          </div>
        </div>
      );
    });
  };

  return (
    <section className="board">
      {props.showAdd && (
        <AddTask
          setIsAddingTask={props.setShowAdd}
          setTasks={setTasks}
          editTask={editTask}
          setEditTask={setEditTask}
        />
      )}

      <div
        className={`task-columns ${
          activeColumn === "todo" ? "handle-hover" : ""
        }`}
        onDragOver={(e) => handleDragOver(e, "todo")}
        onDragLeave={handleDragLeave}
        onDrop={(e) => handleDrop(e, "todo")}
      >
        <div className="heading">
          <div className="left">Task To Do</div>

          <div className="right">Count : {todoTasks.length}</div>
        </div>

        {renderTasks(todoTasks)}
      </div>

      <div
        className={`task-columns ${
          activeColumn === "progress" ? "handle-hover" : ""
        }`}
        onDragOver={(e) => handleDragOver(e, "progress")}
        onDragLeave={handleDragLeave}
        onDrop={(e) => handleDrop(e, "progress")}
      >
        <div className="heading">
          <div className="left">Task In Progress</div>

          <div className="right">Count : {progressTasks.length}</div>
        </div>

        {renderTasks(progressTasks)}
      </div>

      <div
        className={`task-columns ${
          activeColumn === "done" ? "handle-hover" : ""
        }`}
        onDragOver={(e) => handleDragOver(e, "done")}
        onDragLeave={handleDragLeave}
        onDrop={(e) => handleDrop(e, "done")}
      >
        <div className="heading">
          <div className="left">Task Done</div>

          <div className="right">Count : {doneTasks.length}</div>
        </div>

        {renderTasks(doneTasks)}
      </div>
    </section>
  );
};

export default Section;
