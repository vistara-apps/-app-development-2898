import React from 'react';
import { AlertTriangle, CheckCircle, Info, X } from 'lucide-react';

const AlertNotification = ({ 
  type = 'info', 
  title, 
  message, 
  onClose,
  className = ''
}) => {
  const getAlertStyles = () => {
    switch (type) {
      case 'success':
        return {
          container: 'border-success/20 bg-success/10',
          icon: <CheckCircle className="w-5 h-5 text-success" />,
          titleColor: 'text-success'
        };
      case 'warning':
        return {
          container: 'border-yellow-500/20 bg-yellow-500/10',
          icon: <AlertTriangle className="w-5 h-5 text-yellow-500" />,
          titleColor: 'text-yellow-500'
        };
      case 'danger':
      case 'error':
        return {
          container: 'border-error/20 bg-error/10',
          icon: <AlertTriangle className="w-5 h-5 text-error" />,
          titleColor: 'text-error'
        };
      default:
        return {
          container: 'border-primary/20 bg-primary/10',
          icon: <Info className="w-5 h-5 text-primary" />,
          titleColor: 'text-primary'
        };
    }
  };

  const styles = getAlertStyles();

  return (
    <div className={`
      border rounded-lg p-4 shadow-card transition-all duration-200
      ${styles.container}
      ${className}
    `}>
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          {styles.icon}
        </div>
        
        <div className="flex-1 min-w-0">
          {title && (
            <h4 className={`text-sm font-medium ${styles.titleColor} mb-1`}>
              {title}
            </h4>
          )}
          
          {message && (
            <p className="text-sm text-text-secondary">
              {message}
            </p>
          )}
        </div>
        
        {onClose && (
          <button
            onClick={onClose}
            className="flex-shrink-0 p-1 rounded-md hover:bg-gray-700 transition-colors"
          >
            <X className="w-4 h-4 text-text-secondary hover:text-text-primary" />
          </button>
        )}
      </div>
    </div>
  );
};

export default AlertNotification;