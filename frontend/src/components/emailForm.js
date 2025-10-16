
export default function EmailItem({ email }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        gap: '2%',
        padding: '4px 8px',
        marginBottom: '6px',
        alignItems: 'center',
      }}
    >
      <div style={{ width: '10%' }}>
        No
      </div>
      <div style={{ width: '50%', overflow: 'hidden', textOverflow: 'ellipsis' }}>
        Email
      </div>
      <div style={{ width: '20%', overflow: 'hidden', textOverflow: 'ellipsis', marginLeft: '3%' }}>
        Repeats
      </div>
    </div>
  );
}