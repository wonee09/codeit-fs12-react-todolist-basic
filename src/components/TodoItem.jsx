import styles from '../App.module.css';

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className={todo.completed ? styles.completed : ''} style={{ padding: '12px', borderBottom: '1px solid #eee' }}>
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
          onClick={() => onDelete(todo.id)}
          style={{ padding: '4px 12px', fontSize: '14px', cursor: 'pointer', color: '#e74c3c' }}
        >
          삭제
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
