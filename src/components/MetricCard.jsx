import React from 'react';

const MetricCard = ({ 
  title, 
  value, 
  subtitle, 
  trend, 
  trendDirection = 'up',
  variant = 'default',
  icon: Icon,
  className = ''
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'success':
        return 'border-success/20 bg-success/5';
      case 'warning':
        return 'border-yellow-500/20 bg-yellow-500/5';
      case 'error':
        return 'border-error/20 bg-error/5';
      case 'primary':
        return 'border-primary/20 bg-primary/5';
      case 'accent':
        return 'border-accent/20 bg-accent/5';
      default:
        return 'border-gray-700 bg-surface';
    }
  };

  const getTrendColor = () => {
    if (trendDirection === 'up') {
      return variant === 'error' ? 'text-error' : 'text-success';
    }
    return variant === 'success' ? 'text-error' : 'text-success';
  };

  return (
    <div className={`
      p-6 rounded-lg border shadow-card transition-all duration-200 hover:shadow-lg
      ${getVariantStyles()}
      ${className}
    `}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            {Icon && <Icon className="w-5 h-5 text-text-secondary" />}
            <p className="text-sm font-medium text-text-secondary">{title}</p>
          </div>
          
          <p className="text-3xl font-bold text-text-primary mb-1">{value}</p>
          
          {subtitle && (
            <p className="text-sm text-text-secondary">{subtitle}</p>
          )}
          
          {trend && (
            <div className="flex items-center space-x-1 mt-2">
              <span className={`text-sm font-medium ${getTrendColor()}`}>
                {trendDirection === 'up' ? '↗' : '↘'} {trend}
              </span>
              <span className="text-xs text-text-secondary">vs last period</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MetricCard;