// Reusable Button component, styled with Tailwind CSS.
//   label   - text on the button
//   onClick - function to run when clicked
function Button({ label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="bg-white text-gray-900 font-semibold px-4 py-2 rounded-md shadow hover:bg-gray-100 active:scale-95 transition"
    >
      {label}
    </button>
  )
}

export default Button;
