import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const Breadcrumbs = ({ items = [], light = false }) => {
  return (
    <nav aria-label="Breadcrumb" className="py-2 sm:py-3">
      <ol
        className={`flex items-center flex-wrap gap-2 text-xs md:text-sm ${
          light ? 'text-ivory/75' : 'text-muted'
        }`}
      >
        <li className="inline-flex items-center">
          <Link
            to="/"
            className={`inline-flex items-center gap-1.5 transition-colors ${
              light ? 'hover:text-brass-light' : 'hover:text-espresso'
            }`}
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={index} className="inline-flex items-center gap-2">
              <ChevronRight
                className={`w-3.5 h-3.5 shrink-0 ${
                  light ? 'text-ivory/40' : 'text-muted-light'
                }`}
              />
              {isLast || !item.to ? (
                <span
                  className={`font-semibold line-clamp-1 ${
                    light ? 'text-brass-light' : 'text-espresso'
                  }`}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.to}
                  className={`transition-colors line-clamp-1 ${
                    light ? 'hover:text-brass-light' : 'hover:text-espresso'
                  }`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
