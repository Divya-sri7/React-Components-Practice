function Button({ text, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "10px 20px",
        backgroundColor: "green",
        color: "white",
        border: "none",
        cursor: "pointer"
      }}
    >
      {text}
    </button>
  );
}

export default Button;