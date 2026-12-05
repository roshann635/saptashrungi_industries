const StatsCard = ({ title, value, icon: Icon, trend, subtitle, color = 'forest' }) => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-beige shadow-sm flex items-start justify-between">
      <div>
        <span className="text-xs font-semibold text-muted uppercase tracking-wider block">
          {title}
        </span>
        <h3 className="font-heading text-3xl font-bold text-forest-dark mt-2 mb-1">
          {value}
        </h3>
        {subtitle && (
          <p className="text-xs text-muted font-light">{subtitle}</p>
        )}
      </div>
      <div className="w-12 h-12 rounded-xl bg-forest/10 text-forest flex items-center justify-center flex-shrink-0">
        <Icon className="w-6 h-6" />
      </div>
    </div>
  );
};

export default StatsCard;
