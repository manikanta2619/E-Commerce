import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export const NotFoundPage = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-surface-50 p-6 text-center">
      <h1 className="text-9xl font-bold text-primary-100 mb-4">404</h1>
      <h2 className="text-3xl font-bold text-surface-900 mb-4">Page Not Found</h2>
      <p className="text-lg text-surface-600 mb-8 max-w-md">
        Oops! The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <Link 
        to="/" 
        className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white bg-primary-600 rounded-xl hover:bg-primary-500 transition-colors shadow-lg shadow-primary-600/30"
      >
        <Home className="w-5 h-5 mr-2" />
        Back to Home
      </Link>
    </div>
  );
};
