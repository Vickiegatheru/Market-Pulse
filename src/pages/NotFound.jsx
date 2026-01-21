import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="text-center mt-20">
      <h1 className="text-4xl font-bold text-red-500 mb-4">404</h1>
      <p className="text-gray-400 mb-4">Page not found.</p>
      <Link to="/" className="text-blue-500 hover:underline">
        Go back Home
      </Link>
    </div>
  );
};

export default NotFound;