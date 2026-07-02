const Button = ({ text, onClick }) => {
  return (
    <div className="flex justify-end">
        <button
        onClick={onClick}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
        {text}
        </button>
    </div>
  );
};

export default Button;