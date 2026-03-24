function SortButtons({ sortOrder, onSortChange }) {
  return (
    <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
      <button
        onClick={() => onSortChange('newest')}
        style={{
          padding: '6px 16px',
          fontSize: '14px',
          cursor: 'pointer',
          backgroundColor: sortOrder === 'newest' ? '#4CAF50' : '#e0e0e0',
          color: sortOrder === 'newest' ? 'white' : '#333',
          border: 'none',
          borderRadius: '4px',
        }}
      >
        최신순
      </button>
      <button
        onClick={() => onSortChange('oldest')}
        style={{
          padding: '6px 16px',
          fontSize: '14px',
          cursor: 'pointer',
          backgroundColor: sortOrder === 'oldest' ? '#4CAF50' : '#e0e0e0',
          color: sortOrder === 'oldest' ? 'white' : '#333',
          border: 'none',
          borderRadius: '4px',
        }}
      >
        오래된순
      </button>
    </div>
  );
}

export default SortButtons;
