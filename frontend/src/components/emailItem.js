
function isFibonacci(num) {
  if (num < 0) return false;
  const isPerfectSquare = (x) => {
    let s = Math.floor(Math.sqrt(x));
    return s * s === x;
  };
  return (
    isPerfectSquare(5 * num * num + 4) ||
    isPerfectSquare(5 * num * num - 4)
  );
}

export default function EmailItem({ email }) {
  const fib = isFibonacci(email.repeats);
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        gap: '2%',
        padding: '4px 8px',
        marginBottom: '6px',
        alignItems: 'center',
        backgroundColor: fib ? "red" : "transparent",
        fontWeight: fib ? "bold" : "normal",
      }}
    >
      <div style={{ width: '10%' }}>
        {email.number}
      </div>
      <div style={{ width: '50%', overflow: 'hidden', textOverflow: 'ellipsis' }}>
        {email.email}
      </div>
      <div style={{ width: '20%', overflow: 'hidden', textOverflow: 'ellipsis', marginLeft: '3%' }}>
        {email.repeats}
      </div>
    </div>
  );
}