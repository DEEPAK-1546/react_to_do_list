import React, { Component } from 'react';
import './App.css';

class App extends Component {
  state = {
    todos: [],
    todoInput: ''
  };

  addTodo = () => {
    const { todoInput, todos } = this.state;
    const text = todoInput.trim();
    if (text === '') return;

    const newTodo = {
      id: Date.now(),
      text,
      completed: false
    };

    this.setState({
      todos: [...todos, newTodo],
      todoInput: ''
    });
  };

  onKeyDownTodo = (event) => {
    if (event.key === 'Enter') {
      this.addTodo();
    }
  };

  toggleTodo = (id) => {
    this.setState((prevState) => ({
      todos: prevState.todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    }));
  };

  deleteTodo = (id) => {
    this.setState((prevState) => ({
      todos: prevState.todos.filter((todo) => todo.id !== id)
    }));
  };

  render() {
    const { todos, todoInput } = this.state;

    return (
      <div className="todo-container">
        <h1>Todo List</h1>

        <input
          type="text"
          placeholder="Add a task..."
          value={todoInput}
          onChange={(e) => this.setState({ todoInput: e.target.value })}
          onKeyDown={this.onKeyDownTodo}
          className="todo-input"
        />

        <button onClick={this.addTodo} className="add-btn">
          Add
        </button>

        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo.id} className="todo-item">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => this.toggleTodo(todo.id)}
                style={{ marginRight: '10px' }}
              />

              <span
                className="todo-text"
                style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}
              >
                {todo.text}
              </span>

              <button onClick={() => this.deleteTodo(todo.id)} className="delete-btn">
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

export default App;





