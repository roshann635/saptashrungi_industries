import { PackageOpen } from 'lucide-react';
import Button from './Button';

const EmptyState = ({
  icon: Icon = PackageOpen,
  title = 'No items found',
  description = 'There are no items matching your criteria at this moment.',
  actionText,
  actionLink,
  onAction,
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-12 bg-ivory rounded-3xl border border-taupe max-w-lg mx-auto my-8 shadow-2xs">
      <div className="w-16 h-16 rounded-full bg-stone border border-taupe flex items-center justify-center text-brass mb-4">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="font-heading text-xl font-bold text-espresso mb-2">{title}</h3>
      <p className="text-muted text-sm max-w-sm mb-6">{description}</p>
      {actionText && (actionLink || onAction) && (
        <Button to={actionLink} onClick={onAction} variant="primary" size="sm">
          {actionText}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
