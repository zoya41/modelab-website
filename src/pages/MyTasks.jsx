
import { useState, useEffect } from "react";

function MyTasks() {
  // Load assignments from browser storage
  const [assignments, setAssignments] = useState(() => {
    try {
      const saved = localStorage.getItem("studentAssignments");
      const parsed = saved ? JSON.parse(saved) : [];

      return parsed.map((task) => ({
        ...task,
        deadline: /^\d{4}-\d{2}-\d{2}$/.test(task.deadline || "")
          ? task.deadline
          : "",
        status: task.status === "Completed" ? "Completed" : "Pending"
      }));
    } catch {
      return [];
    }
  });

  // Form fields
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [deadline, setDeadline] = useState("");
  const [description, setDescription] = useState("");
  const [filter, setFilter] = useState("All");

  // Save assignments automatically
  useEffect(() => {
    localStorage.setItem(
      "studentAssignments",
      JSON.stringify(assignments)
    );
  }, [assignments]);

  // Determine assignment status
  const getStatus = (task) => {
    if (task.status === "Completed") return "Completed";
    if (task.deadline && task.deadline < new Date().toLocaleDateString("en-CA")) {
      return "Overdue";
    }
    return "Pending";
  };

  // Add assignment
  const handleAddAssignment = (e) => {
    e.preventDefault();

    if (!title.trim() || !subject.trim() || !deadline) {
      alert("Please enter the assignment name, subject and deadline.");
      return;
    }

    const newAssignment = {
      id: Date.now(),
      title: title.trim(),
      subject: subject.trim(),
      deadline,
      description: description.trim(),
      status: "Pending"
    };

    setAssignments((previous) => [...previous, newAssignment]);

    setTitle("");
    setSubject("");
    setDeadline("");
    setDescription("");
  };

  // Mark assignment completed
  const completeAssignment = (id) => {
    setAssignments((previous) =>
      previous.map((task) =>
        task.id === id
          ? { ...task, status: "Completed" }
          : task
      )
    );
  };

  // Delete assignment
  const deleteAssignment = (id) => {
    if (window.confirm("Are you sure you want to delete this assignment?")) {
      setAssignments((previous) =>
        previous.filter((task) => task.id !== id)
      );
    }
  };

  // Filter assignments
  const filteredAssignments = assignments.filter((task) => {
    if (filter === "All") return true;
    return getStatus(task) === filter;
  });

  return (
    <div className="page-container">

      <div className="page-header">
        <h1>Academic Assignments</h1>
        <p>Manage your school assignments and deadlines.</p>
      </div>

      {/* Add Assignment Form */}
      <div className="form-card">
        <h2>Add New Assignment</h2>

        <form onSubmit={handleAddAssignment}>

          <div className="form-group">
            <label>Assignment Name</label>
            <input
              type="text"
              placeholder="Enter assignment name"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Subject</label>
            <input
              type="text"
              placeholder="Enter subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Submission Deadline</label>
            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              placeholder="Enter assignment details"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="4"
            />
          </div>

          <button type="submit" className="primary-button">
            + Add Assignment
          </button>

        </form>
      </div>

      {/* Assignment Records */}
      <div className="records-section">

        <div className="records-heading">
          <h2>Assignment Records</h2>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Assignments</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
            <option value="Overdue">Overdue</option>
          </select>
        </div>

        {filteredAssignments.length === 0 ? (
          <div className="empty-state">
            <h3>No assignments found</h3>
            <p>Add an academic assignment to see it here.</p>
          </div>
        ) : (
          <div className="assignment-list">

            {filteredAssignments.map((task) => (
              <div className="assignment-card" key={task.id}>

                <div className="assignment-info">
                  <h3>{task.title}</h3>

                  <p><strong>Subject:</strong> {task.subject}</p>

                  <p>
                    <strong>Deadline:</strong>{" "}
                    {task.deadline
                      ? new Date(task.deadline + "T12:00:00").toLocaleDateString()
                      : "Not set"}
                  </p>

                  <p>
                    <strong>Status:</strong>{" "}
                    <span className={`status ${getStatus(task).toLowerCase()}`}>
                      {getStatus(task)}
                    </span>
                  </p>

                 {task.description && (
                      <details className="read-more">
                        <summary>
                          {task.description.slice(0, 80)}
                          {task.description.length > 80 ? "... Read More" : ""}
                        </summary>
                        {task.description.length > 80 && <p>{task.description}</p>}
                      </details>
                    )}
                </div>

                <div className="task-actions">

                  {getStatus(task) !== "Completed" && (
                    <button
                      className="complete-button"
                      onClick={() => completeAssignment(task.id)}
                    >
                      Mark as Completed
                    </button>
                  )}

                  <button
                    className="delete-button"
                    onClick={() => deleteAssignment(task.id)}
                  >
                    Delete Assignment
                  </button>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>

    </div>
  );
}

export default MyTasks;
