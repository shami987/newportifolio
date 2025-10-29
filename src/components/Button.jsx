
function Button({ text }) {
    return (
        <button className="mt-6 border-2 border-purple-400 px-6 py-2 rounded-full hover:bg-purple-500 hover: text-white transition">
            {text}
        </button>
    );
}

export default Button;