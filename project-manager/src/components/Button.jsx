export default function Button({children, ...props}) {
  return (
    <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition duration-200"
    
    {...props}>
      {children}
    </button>
  );
}
