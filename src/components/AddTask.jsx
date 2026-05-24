import React, { useEffect, useState } from "react";

const AddTask = ({
  setIsAddingTask,
  setTasks,
  editTask,
  setEditTask,
}) => {

  const [taskHeading, setTaskHeading] = useState("");
  const [taskDescription, setTaskDescription] = useState("");

  useEffect(() => {
    if (editTask) {
      setTaskHeading(editTask.taskheading);
      setTaskDescription(editTask.taskdescription);
    }
  }, [editTask]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !taskHeading.trim() ||
      !taskDescription.trim()
    ) return;

    // EDIT TASK
    if (editTask) {

      setTasks((prev) =>
        prev.map((task) =>
          task.id === editTask.id
            ? {
                ...task,
                taskheading: taskHeading,
                taskdescription: taskDescription,
              }
            : task
        )
      );

      setEditTask(null);

    } else {

      // ADD TASK
      const newTask = {
        id: Date.now(),
        taskheading: taskHeading,
        taskdescription: taskDescription,
        status: "todo",
      };

      setTasks((prev) => [...prev, newTask]);
    }

    setTaskHeading("");
    setTaskDescription("");

    setIsAddingTask(false);
  };

  const closeModal = () => {
    setIsAddingTask(false);
    setEditTask(null);
  };

  return (
    <div className="add-modal">

      <form
        className="add-form"
        onSubmit={handleSubmit}
      >

        <p
          type="button"
          className="close-btn"
          onClick={closeModal}
        >
          ✕
        </p>

        <h2>
          {editTask
            ? "Edit Task"
            : "Add New Task"}
        </h2>

        <input
          type="text"
          placeholder="Enter Task Title"
          value={taskHeading}
          onChange={(e) =>
            setTaskHeading(
              e.target.value.slice(0, 30)
            )
          }
          required
        />

        <textarea
          placeholder="Enter Task Description"
          value={taskDescription}
          onChange={(e) =>
            setTaskDescription(
              e.target.value.slice(0, 100)
            )
          }
          required
        />

        <button type="submit">
          {editTask ? "Update Task" : "Add Task"}
        </button>

      </form>
    </div>
  );
};

export default AddTask;