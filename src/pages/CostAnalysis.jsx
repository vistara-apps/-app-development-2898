import React, { useMemo, useState } from 'react';
import { DollarSign, TrendingDown, TrendingUp, Filter } from 'lucide-react';
import MetricCard from '../components/MetricCard';
import CostChart from '../components/CostChart';
import DataTable from '../components/DataTable';
import { mockData } from '../data/mockData';

const CostAnalysis = () => {
  const [timeRange, setTimeRange] = useState('24h');
  const [costType, setCostType] = useState('all');

  // Calculate cost metrics
  const costMetrics = useMemo(() => {
    const totalModelCosts = mockData.modelCosts.reduce((sum, cost) => sum + cost.amount, 0);
    const totalEndpointCosts = mockData.endpointCosts.reduce((sum, cost) => sum + cost.amount, 0);
    const totalCosts = totalModelCosts + totalEndpointCosts;

    const trainingCosts = mockData.modelCosts
      .filter(cost => cost.costCategory === 'training')
      .reduce((sum, cost) => sum + cost.amount, 0);
    
    const inferenceCosts = [
      ...mockData.modelCosts.filter(cost => cost.costCategory === 'inference'),
      ...mockData.endpointCosts
    ].reduce((sum, cost) => sum + cost.amount, 0);

    return {
      totalCosts,
      totalModelCosts,
      totalEndpointCosts,
      trainingCosts,
      inferenceCosts
    };
  }, []);

  // Cost breakdown by model
  const costByModel = useMemo(() => {
    const modelCostMap = {};
    
    mockData.modelCosts.forEach(cost => {
      const model = mockData.aiModels.find(m => m.modelId === cost.modelId);
      const modelName = model ? model.name : 'Unknown';
      if (!modelCostMap[modelName]) {
        modelCostMap[modelName] = { training: 0, inference: 0 };
      }
      modelCostMap[modelName][cost.costCategory] += cost.amount;
    });

    return Object.entries(modelCostMap).map(([name, costs]) => ({
      name,
      training: costs.training,
      inference: costs.inference,
      total: costs.training + costs.inference
    }));
  }, []);

  // Cost breakdown by team
  const costByTeam = useMemo(() => {
    const teamCostMap = {};
    
    mockData.endpointCosts.forEach(cost => {
      const endpoint = mockData.aiEndpoints.find(e => e.endpointId === cost.endpointId);
      if (endpoint) {
        const team = mockData.teams.find(t => t.teamId === endpoint.teamId);
        const teamName = team ? team.name : 'Unknown';
        teamCostMap[teamName] = (teamCostMap[teamName] || 0) + cost.amount;
      }
    });

    return Object.entries(teamCostMap).map(([name, value]) => ({ name, value }));
  }, []);

  // Time series cost data
  const timeSeriesData = useMemo(() => {
    const hourlyData = {};
    
    [...mockData.modelCosts, ...mockData.endpointCosts].forEach(cost => {
      const hour = new Date(cost.timestamp).getHours();
      const key = `${hour}:00`;
      hourlyData[key] = (hourlyData[key] || 0) + cost.amount;
    });

    return Object.entries(hourlyData)
      .map(([hour, value]) => ({ name: hour, value }))
      .sort((a, b) => parseInt(a.name) - parseInt(b.name));
  }, []);

  // Detailed cost table data
  const detailedCostData = useMemo(() => {
    const modelData = mockData.modelCosts.map(cost => {
      const model = mockData.aiModels.find(m => m.modelId === cost.modelId);
      return {
        type: 'Model',
        name: model ? model.name : 'Unknown',
        category: cost.costCategory,
        amount: cost.amount,
        timestamp: new Date(cost.timestamp).toLocaleString()
      };
    });

    const endpointData = mockData.endpointCosts.map(cost => {
      const endpoint = mockData.aiEndpoints.find(e => e.endpointId === cost.endpointId);
      return {
        type: 'Endpoint',
        name: endpoint ? endpoint.name : 'Unknown',
        category: cost.costCategory,
        amount: cost.amount,
        timestamp: new Date(cost.timestamp).toLocaleString()
      };
    });

    return [...modelData, ...endpointData]
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }, []);

  const costTableColumns = [
    { key: 'type', label: 'Type' },
    { key: 'name', label: 'Name' },
    { key: 'category', label: 'Category' },
    { 
      key: 'amount', 
      label: 'Amount',
      render: (value) => `$${value.toFixed(2)}`
    },
    { key: 'timestamp', label: 'Timestamp' }
  ];

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4 p-4 bg-surface rounded-lg border border-gray-700">
        <Filter className="w-5 h-5 text-text-secondary" />
        
        <div className="flex items-center space-x-2">
          <label className="text-sm text-text-secondary">Time Range:</label>
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-1 bg-bg border border-gray-600 rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="1h">Last Hour</option>
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
          </select>
        </div>

        <div className="flex items-center space-x-2">
          <label className="text-sm text-text-secondary">Cost Type:</label>
          <select 
            value={costType}
            onChange={(e) => setCostType(e.target.value)}
            className="px-3 py-1 bg-bg border border-gray-600 rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Costs</option>
            <option value="training">Training Only</option>
            <option value="inference">Inference Only</option>
          </select>
        </div>
      </div>

      {/* Cost Overview Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Costs"
          value={`$${costMetrics.totalCosts.toFixed(2)}`}
          trend="+8.2%"
          trendDirection="up"
          variant="primary"
          icon={DollarSign}
        />
        
        <MetricCard
          title="Training Costs"
          value={`$${costMetrics.trainingCosts.toFixed(2)}`}
          trend="+15.1%"
          trendDirection="up"
          variant="warning"
          icon={TrendingUp}
        />
        
        <MetricCard
          title="Inference Costs"
          value={`$${costMetrics.inferenceCosts.toFixed(2)}`}
          trend="-3.7%"
          trendDirection="down"
          variant="success"
          icon={TrendingDown}
        />
        
        <MetricCard
          title="Cost per Request"
          value="$0.024"
          trend="-12.5%"
          trendDirection="down"
          variant="accent"
          icon={DollarSign}
        />
      </div>

      {/* Cost Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CostChart
          data={timeSeriesData}
          type="line"
          title="Cost Trend Over Time"
          height={300}
        />
        
        <CostChart
          data={costByTeam}
          type="pie"
          title="Cost by Team"
          height={300}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CostChart
          data={costByModel}
          type="bar"
          title="Cost by Model"
          height={300}
        />
        
        <CostChart
          data={[
            { name: 'Training', value: costMetrics.trainingCosts },
            { name: 'Inference', value: costMetrics.inferenceCosts }
          ]}
          type="pie"
          title="Training vs Inference Costs"
          height={300}
        />
      </div>

      {/* Detailed Cost Table */}
      <DataTable
        title="Detailed Cost Breakdown"
        data={detailedCostData}
        columns={costTableColumns}
        searchable={true}
        sortable={true}
        pageSize={15}
      />
    </div>
  );
};

export default CostAnalysis;