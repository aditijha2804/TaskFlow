
import { useEffect, useState } from 'react';
import api from './api';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'Medium',
    status: 'Pending',
    dueDate: '',
  });

  // Fetch tasks
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await api.get('/tasks');
        setTasks(response.data);
      } catch (err) {
        console.error(err);
        setError('Unable to load tasks. Please check the backend.');
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  // Task statistics
  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter(
    (task) => task.status === 'Pending'
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === 'Completed'
  ).length;

  // Status badge class
  const getStatusClass = (status) => {
    if (status === 'Pending') return 'pending';
    if (status === 'In Progress') return 'progress';
    if (status === 'Completed') return 'completed';
    return '';
  };

  // Priority badge class
  const getPriorityClass = (priority) => {
    if (priority === 'High') return 'priority-high';
    if (priority === 'Medium') return 'priority-medium';
    if (priority === 'Low') return 'priority-low';
    return '';
  };

  // Search and filter
  const filteredTasks = tasks.filter((task) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      task.title.toLowerCase().includes(search) ||
      (task.description || '').toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === 'All' || task.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Handle form changes
  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      priority: 'Medium',
      status: 'Pending',
      dueDate: '',
    });

    setEditingTaskId(null);
    setShowForm(false);
  };

  // Create or update task
  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const taskData = {
        ...formData,
        dueDate: formData.dueDate || null,
      };

      if (editingTaskId) {
        const response = await api.put(
          `/tasks/${editingTaskId}`,
          taskData
        );

        setTasks((previousTasks) =>
          previousTasks.map((task) =>
            task._id === editingTaskId ? response.data : task
          )
        );
      } else {
        const response = await api.post('/tasks', taskData);

        setTasks((previousTasks) => [
          response.data,
          ...previousTasks,
        ]);
      }

      resetForm();
      setError('');
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message ||
        'Unable to save task. Please try again.'
      );
    }
  };

  // Edit task
  const handleEdit = (task) => {
    setFormData({
      title: task.title,
      description: task.description || '',
      priority: task.priority || 'Medium',
      status: task.status || 'Pending',
      dueDate: task.dueDate
        ? new Date(task.dueDate).toISOString().slice(0, 10)
        : '',
    });

    setEditingTaskId(task._id);
    setShowForm(true);
    setError('');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Delete task
  const handleDelete = async (taskId) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this task?'
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/tasks/${taskId}`);

      setTasks((previousTasks) =>
        previousTasks.filter((task) => task._id !== taskId)
      );

      setError('');
    } catch (err) {
      console.error(err);
      setError('Unable to delete task. Please try again.');
    }
  };

  return (
    <div className="app-container">

      <aside className="sidebar">
        <div className="logo">
          Task<span>Flow.</span>
        </div>

        <nav className="nav-menu">
  <div
    className={`nav-item ${statusFilter === 'All' ? 'active' : ''}`}
    onClick={() => setStatusFilter('All')}
  >
    🏠 Dashboard
  </div>

  <div
    className="nav-item"
    onClick={() => setStatusFilter('All')}
  >
    📋 My Tasks
  </div>

  <div
    className={`nav-item ${statusFilter === 'Pending' ? 'active' : ''}`}
    onClick={() => setStatusFilter('Pending')}
  >
    ⏳ Pending
  </div>

  <div
    className={`nav-item ${statusFilter === 'Completed' ? 'active' : ''}`}
    onClick={() => setStatusFilter('Completed')}
  >
    ✅ Completed
  </div>
</nav>
      </aside>

      <main className="main-content">

        <header className="top-bar">
          <div className="welcome">
            <h1>Welcome back! 👋</h1>
            <p>Here's what's happening with your tasks today.</p>
          </div>

          <div className="profile">
            👩 My Workspace
          </div>
        </header>

        {/* Statistics */}
        <section className="stats-grid">
          <div className="stat-card purple">
            <h3>📋 Total Tasks</h3>
            <h2>{totalTasks}</h2>
          </div>

          <div className="stat-card coral">
            <h3>⏳ Pending Tasks</h3>
            <h2>{pendingTasks}</h2>
          </div>

          <div className="stat-card mint">
            <h3>✅ Completed Tasks</h3>
            <h2>{completedTasks}</h2>
          </div>
        </section>

        <section className="tasks-section">

          {/* Create/Edit Form */}
          {showForm && (
            <div className="task-form">
              <h2>
                {editingTaskId ? 'Edit Your Task ✏️' : 'Create a New Task ✨'}
              </h2>

              <form onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Task title"
                  required
                  minLength={3}
                  maxLength={100}
                />

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Task description"
                  maxLength={500}
                />

                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleInputChange}
                >
                  <option value="Low">Low Priority</option>
                  <option value="Medium">Medium Priority</option>
                  <option value="High">High Priority</option>
                </select>

                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>

                <input
                  type="date"
                  name="dueDate"
                  value={formData.dueDate}
                  onChange={handleInputChange}
                />

                <div className="form-actions">
                  <button type="submit" className="add-button">
                    {editingTaskId ? 'Update Task' : 'Save Task'}
                  </button>

                  <button
                    type="button"
                    className="cancel-button"
                    onClick={resetForm}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Task heading */}
          <div className="section-header">
            <h2>My Tasks ✨</h2>

            <button
              className="add-button"
              onClick={() => {
                resetForm();
                setShowForm(true);
              }}
            >
              + Add New Task
            </button>
          </div>

          {/* Search and Filter */}
          <div style={{
            display: 'flex',
            gap: '12px',
            marginBottom: '25px',
            flexWrap: 'wrap',
          }}>
            <input
              type="text"
              placeholder="🔍 Search tasks..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              style={{
                flex: '1',
                minWidth: '180px',
                padding: '13px 15px',
                border: '1px solid #e4def3',
                borderRadius: '10px',
              }}
            />

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              style={{
                padding: '13px 15px',
                border: '1px solid #e4def3',
                borderRadius: '10px',
                background: 'white',
              }}
            >
              <option value="All">All Tasks</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          {/* Messages */}
          {error && <p>{error}</p>}
          {loading && <p>Loading your tasks...</p>}

          {!loading && filteredTasks.length === 0 && (
            <p>
              {tasks.length === 0
                ? 'No tasks yet. Add your first task!'
                : 'No matching tasks found.'}
            </p>
          )}

          {/* Task list */}
          {!loading && filteredTasks.map((task) => (
            <div className="task-row" key={task._id}>
              <div>
                <p className="task-title">{task.title}</p>

                <p className="task-description">
                  {task.description || 'No description provided'}
                </p>

                <span className={`priority-badge ${getPriorityClass(task.priority)}`}>
                  {task.priority || 'Medium'} Priority
                </span>

                {task.dueDate && (
                  <p className="task-description">
                    Due: {new Date(task.dueDate).toLocaleDateString()}
                  </p>
                )}
              </div>

              <div>
                <span className={`badge ${getStatusClass(task.status)}`}>
                  {task.status}
                </span>

                <div style={{
                  display: 'flex',
                  gap: '8px',
                  marginTop: '10px',
                }}>
                  <button
                    type="button"
                    className="add-button"
                    onClick={() => handleEdit(task)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="cancel-button"
                    onClick={() => handleDelete(task._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}

        </section>
      </main>
    </div>
  );
}

export default App;
