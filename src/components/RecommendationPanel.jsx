import React from 'react';
import { TrendingUp, DollarSign, Zap, ChevronRight } from 'lucide-react';

const RecommendationPanel = ({ recommendations = [], onActionClick }) => {
  const getImpactColor = (impact) => {
    switch (impact.toLowerCase()) {
      case 'high':
        return 'text-error bg-error/10 border-error/20';
      case 'medium':
        return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
      case 'low':
        return 'text-success bg-success/10 border-success/20';
      default:
        return 'text-text-secondary bg-gray-500/10 border-gray-500/20';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'cost':
        return <DollarSign className="w-5 h-5" />;
      case 'performance':
        return <TrendingUp className="w-5 h-5" />;
      default:
        return <Zap className="w-5 h-5" />;
    }
  };

  return (
    <div className="bg-surface border border-gray-700 rounded-lg shadow-card">
      <div className="p-6 border-b border-gray-700">
        <h3 className="text-lg font-semibold text-text-primary">
          AI Cost Optimization Recommendations
        </h3>
        <p className="text-sm text-text-secondary mt-1">
          Data-driven insights to reduce operational costs
        </p>
      </div>

      <div className="divide-y divide-gray-700">
        {recommendations.length === 0 ? (
          <div className="p-6 text-center">
            <Zap className="w-12 h-12 text-text-secondary mx-auto mb-4" />
            <p className="text-text-secondary">No recommendations available at this time</p>
          </div>
        ) : (
          recommendations.map((rec) => (
            <div key={rec.id} className="p-6 hover:bg-bg/50 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    {getTypeIcon(rec.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="text-sm font-medium text-text-primary">
                        {rec.title}
                      </h4>
                      <span className={`
                        px-2 py-1 text-xs font-medium rounded-full border
                        ${getImpactColor(rec.impact)}
                      `}>
                        {rec.impact} Impact
                      </span>
                    </div>
                    
                    <p className="text-sm text-text-secondary mb-3">
                      {rec.description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-xs text-text-secondary">
                        <span>Category: {rec.category}</span>
                        {rec.estimatedSavings && (
                          <span className="text-success font-medium">
                            Est. savings: ${rec.estimatedSavings.toLocaleString()}/month
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                
                {onActionClick && (
                  <button
                    onClick={() => onActionClick(rec)}
                    className="ml-4 p-2 text-text-secondary hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RecommendationPanel;