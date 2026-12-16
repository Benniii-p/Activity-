import Button from './Components/Button.jsx'

// Reusable Dashboard component.
// Write it once, then reuse it with different props:
//   Text        - the heading shown in the box (required)
//   color       - a Tailwind background color class (default: bg-red-500)
//   buttonLabel - optional; when given, a Button is shown inside the box
function Dashboard({ Text, color = 'bg-red-500', buttonLabel }) {
  return (
    <>
      <div className={`${color} mt-6 mx-8 p-4 rounded-lg text-center text-white`}>
        <h1 className="text-4xl font-bold">{Text}</h1>
        {buttonLabel && (
          <div className="mt-4">
            <Button label={buttonLabel} onClick={() => alert(`You clicked: ${Text}`)} />
          </div>
        )}
      </div>
    </>
  )
}

export default Dashboard;
