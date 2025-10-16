import { FaTimes } from "react-icons/fa";

export default function ChipItem({ email, onDelete }) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        padding: '2px 8px',
        backgroundColor: '#F44E3B',
        color: 'white',
        fontSize: '14px',
        borderRadius: '4px',
        maxWidth: '150px',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
      }}
    >
      <span
        style={{
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}
      >
        {email}
      </span>
      <FaTimes
        size={12}
        style={{ cursor: 'pointer', flexShrink: 0 }}
        onClick={() => onDelete(email)}
      />
    </div>
  );
}