import { Loader2 } from 'lucide-react';

const Loader = ({ size = 'md', text = 'Loading...' }) => {
  const sizeClasses = {
    sm: 'w-5 h-5',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 text-forest">
      <Loader2 className={`${sizeClasses[size] || sizeClasses.md} animate-spin text-forest`} />
      {text && <p className="mt-3 text-sm font-medium text-muted">{text}</p>}
    </div>
  );
};

export default Loader;
