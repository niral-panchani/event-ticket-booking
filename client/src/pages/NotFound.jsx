import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="text-center mt-20">
      <h1 className="text-5xl font-bold text-gray-800">404</h1>
      <p className="text-gray-600 mt-4">Page not found.</p>
      <Link to="/" className="text-indigo-600 underline mt-4 inline-block">
        Back to Home
      </Link>
    </div>
  );
};

export default NotFound;
