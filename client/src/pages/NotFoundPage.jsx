import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Armchair, Home, ArrowLeft } from 'lucide-react';
import Button from '../components/common/Button';

const NotFoundPage = () => {
  return (
    <>
      <Helmet>
        <title>Page Not Found | Saptashrungi Furniture</title>
      </Helmet>
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 py-16 bg-ivory">
        <div className="w-20 h-20 rounded-full bg-forest/10 text-forest flex items-center justify-center mb-6">
          <Armchair className="w-10 h-10 text-forest" />
        </div>
        <span className="text-xs font-bold uppercase tracking-widest text-wood">404 Error</span>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-forest-dark mt-2 mb-4">
          This Page Could Not Be Found
        </h1>
        <p className="text-sm text-muted max-w-md mb-8 leading-relaxed font-light">
          The page or product you are looking for might have been moved, renamed, or is temporarily unavailable in our catalog.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button to="/" variant="primary" icon={Home}>
            Back to Home
          </Button>
          <Button to="/products" variant="secondary" icon={ArrowLeft}>
            Browse Product Catalogue
          </Button>
        </div>
      </div>
    </>
  );
};

export default NotFoundPage;
