import React, { useState } from "react";

// 1. กำหนด Interface สำหรับโครงสร้างข้อมูล Todo
export interface Todo {
  id: number;
  title: string;
  isDone: boolean;
}

export const TodoApp: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputTitle, setInputTitle] = useState<string>("");

  // State สำหรับการแก้ไขข้อมูล (Update)
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingTitle, setEditingTitle] = useState<string>("");

  // CREATE: เพิ่มรายการใหม่
  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputTitle.trim()) return;

    const newTodo: Todo = {
      id: Date.now(), // ใช้ timestamp เป็น ID แบบง่าย
      title: inputTitle.trim(),
      isDone: false,
    };

    setTodos([...todos, newTodo]);
    setInputTitle("");
  };

  // READ / TOGGLE: เปลี่ยนสถานะ isDone
  const handleToggleDone = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, isDone: !todo.isDone } : todo,
      ),
    );
  };

  // UPDATE: เริ่มการแก้ไข
  const handleStartEdit = (todo: Todo) => {
    setEditingId(todo.id);
    setEditingTitle(todo.title);
  };

  // UPDATE: บันทึกการแก้ไข
  const handleSaveEdit = (id: number) => {
    if (!editingTitle.trim()) return;

    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, title: editingTitle.trim() } : todo,
      ),
    );
    setEditingId(null);
    setEditingTitle("");
  };

  // UPDATE: ยกเลิกการแก้ไข
  const handleCancelEdit = () => {
    setEditingId(null);
    setEditingTitle("");
  };

  // DELETE: ลบรายการ
  const handleDeleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "20px auto",
        fontFamily: "sans-serif",
      }}
    >
      <h2>Todo List (React + TS)</h2>

      {/* ฟอร์มสำหรับ Create */}
      <form
        onSubmit={handleAddTodo}
        style={{ marginBottom: "20px", display: "flex", gap: "8px" }}
      >
        <input
          type="text"
          placeholder="เพิ่มรายการใหม่..."
          value={inputTitle}
          onChange={(e) => setInputTitle(e.target.value)}
          style={{ flex: 1, padding: "8px" }}
        />
        <button type="submit" style={{ padding: "8px 16px" }}>
          เพิ่ม
        </button>
      </form>

      {/* รายการ Todo (Read, Update, Delete) */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.length === 0 && <p>ยังไม่มีรายการ Todo</p>}

        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "8px 0",
              borderBottom: "1px solid #eee",
            }}
          >
            {editingId === todo.id ? (
              // โหมดแก้ไข (Edit View)
              <div style={{ display: "flex", gap: "8px", flex: 1 }}>
                <input
                  type="text"
                  value={editingTitle}
                  onChange={(e) => setEditingTitle(e.target.value)}
                  style={{ flex: 1, padding: "4px" }}
                />
                <button onClick={() => handleSaveEdit(todo.id)}>บันทึก</button>
                <button onClick={handleCancelEdit}>ยกเลิก</button>
              </div>
            ) : (
              // โหมดแสดงผลปกติ (Normal View)
              <>
                <div
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  <input
                    type="checkbox"
                    checked={todo.isDone}
                    onChange={() => handleToggleDone(todo.id)}
                  />
                  <span
                    style={{
                      textDecoration: todo.isDone ? "line-through" : "none",
                      color: todo.isDone ? "#888" : "#000",
                    }}
                  >
                    {todo.title}
                  </span>
                </div>
                <div style={{ display: "flex", gap: "4px" }}>
                  <button onClick={() => handleStartEdit(todo)}>แก้ไข</button>
                  <button onClick={() => handleDeleteTodo(todo.id)}>ลบ</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoApp;
