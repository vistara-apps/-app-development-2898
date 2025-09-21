import React, { useMemo } from 'react';
import { DollarSign, TrendingUp, Clock, AlertTriangle } from 'lucide-react';
import MetricCard from '../components/MetricCard';
import CostChart from '../components/CostChart';
import RecommendationPanel from '../components/RecommendationPanel';
import { mockData } from '../data/mockData';

const Overview = () => {
  // Calculate overview metrics
  const overviewMetrics = useMemo(() => {
    const now = new Date();
    const last24h = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    // Total costs in last 24h
    const totalCosts = [...mockData.modelCosts, ...mockData.endpointCosts]
      .filter(cost => new Date(cost.timestamp) >= last24h)
      .reduce((sum, cost) => sum + cost.amount, 0);

    // Average latency
    const latencyMetrics = mockData.endpointMetrics
      .filter(metric => metric.metricType === 'latency' && new Date(metric.timestamp) >= last24h);
    const avgLatency = latencyMetrics.length > 0 
      ? latencyMetrics.reduce((sum, metric) => sum + metric.value, 0) / latencyMetrics.length 
      : 0;

    // Error rate
    const errorMetrics = mockData.endpointMetrics
      .filter(metric => metric.metricType === 'errorRate' && new Date(metric.timestamp) >= last24h);
    const avgErrorRate = errorMetrics.length > 0 
      ? errorMetrics.reduce((sum, metric) => sum + metric.value, 0) / errorMetrics.length 
      : 0;

    // Active alerts
    const activeAlerts = mockData.alerts.filter(alert => alert.status === 'triggered').length;

    return {
      totalCosts,
      avgLatency,
      avgErrorRate,
      activeAlerts
    };
  }, []);

  // Prepare cost trend data
  const costTrendData = useMemo(() => {
    const hourlyData = {};
    
    [...mockData.modelCosts, ...mockData.endpointCosts].forEach(cost => {
      const hour = new Date(cost.timestamp).getHours();
      const key = `${hour}:00`;
      hourlyData[key] = (hourlyData[key] || 0) + cost.amount;
    });

    return Object.entries(hourlyData)
      .map(([hour, value]) => ({
        name: hour,
        value: value
      }))
      .sort((a, b) => parseInt(a.name) - parseInt(b.name));
  }, []);

  // Prepare performance data
  const performanceData = useMemo(() => {
    const hourlyLatency = {};
    
    mockData.endpointMetrics
      .filter(metric => metric.metricType === 'latency')
      .forEach(metric => {
        const hour = new Date(metric.timestamp).getHours();
        const key = `${hour}:00`;
        if (!hourlyLatency[key]) {
          hourlyLatency[key] = { total: 0, count: 0 };
        }
        hourlyLatency[key].total += metric.value;
        hourlyLatency[key].count += 1;
      });

    return Object.entries(hourlyLatency)
      .map(([hour, data]) => ({
        name: hour,
        value: data.total / data.count
      }))
      .sort((a, b) => parseInt(a.name) - parseInt(b.name));
  }, []);

  // Cost by model data
  const costByModelData = useMemo(() => {
    const modelCostMap = {};
    
    mockData.modelCosts.forEach(cost => {
      const model = mockData.aiModels.find(m => m.modelId === cost.modelId);
      const modelName = model ? model.name : 'Unknown';
      modelCostMap[modelName] = (modelCostMap[modelName] || 0) + cost.amount;
    });

    return Object.entries(modelCostMap)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, []);

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Cost (24h)"
          value={`$${overviewMetrics.totalCosts.toFixed(2)}`}
          trend="+12.5%"
          trendDirection="up"
          variant="primary"
          icon={DollarSign}
        />
        
        <MetricCard
          title="Avg Latency"
          value={`${overviewMetrics.avgLatency.toFixed(0)}ms`}
          trend="-5.3%"
          trendDirection="down"
          variant="success"
          icon={Clock}
        />
        
        <MetricCard
          title="Error Rate"
          value={`${overviewMetrics.avgErrorRate.toFixed(2)}%`}
          trend="+0.8%"
          trendDirection="up"
          variant="error"
          icon={TrendingUp}
        />
        
        <MetricCard
          title="Active Alerts"
          value={overviewMetrics.activeAlerts}
          subtitle={`${mockData.alerts.length} total`}
          variant="warning"
          icon={AlertTriangle}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CostChart
          data={costTrendData}
          type="line"
          title="Cost Trend (24h)"
          height={300}
        />
        
        <CostChart
          data={performanceData}
          type="line"
          title="Average Latency (24h)"
          height={300}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CostChart
          data={costByModelData.slice(0, 6)}
          type="bar"
          title="Cost by Model"
          height={300}
        />
        
        <CostChart
          data={costByModelData.slice(0, 4)}
          type="pie"
          title="Cost Distribution"
          height={300}
        />
      </div>

      {/* Recommendations */}
      <RecommendationPanel 
        recommendations={mockData.recommendations}
        onActionClick={(rec) => console.log('Action clicked:', rec)}
      />
    </div>
  );
};

export default Overview;