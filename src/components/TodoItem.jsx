import { useState } from 'react';
import styles from '../App.module.css';

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);

  const handleSave = () => {
    if (editTitle.trim() === '') return;
    onEdit(todo.id, editTitle.trim());
    setIsEditing(false);
  };

  return (
    <div className={todo.completed ? styles.completed : ''} style={{ padding: '12px', borderBottom: '1px solid #eee' }}>
      {isEditing ? (
        <>
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            style={{ width: '100%', padding: '6px 10px', fontSize: '16px', border: '1px solid #ddd', borderRadius: '4px', marginBottom: '8px' }}
          />
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={handleSave}
              style={{ padding: '4px 12px', fontSize: '14px', cursor: 'pointer' }}
            >
              저장
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              style={{ padding: '4px 12px', fontSize: '14px', cursor: 'pointer', color: '#e74c3c' }}
            >
              삭제
            </button>
          </div>
        </>
      ) : (
        <>
          <p style={{ fontSize: '16px', marginBottom: '4px' }}>{todo.title}</p>
          <p style={{ fontSize: '12px', color: '#888', marginBottom: '8px' }}>
            {new Date(todo.createdAt).toLocaleString('ko-KR')}
          </p>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={() => onToggle(todo.id)}
              style={{ padding: '4px 12px', fontSize: '14px', cursor: 'pointer' }}
            >
              {todo.completed ? '취소' : '완료'}
            </button>
            <button
              onClick={() => {
                setEditTitle(todo.title);
                setIsEditing(true);
              }}
              style={{ padding: '4px 12px', fontSize: '14px', cursor: 'pointer' }}
            >
              수정
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              style={{ padding: '4px 12px', fontSize: '14px', cursor: 'pointer', color: '#e74c3c' }}
            >
              삭제
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default TodoItem;
