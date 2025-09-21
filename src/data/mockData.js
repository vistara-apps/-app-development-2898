// Mock data generator for Aether Monitor
export const generateMockData = () => {
  const teams = [
    { teamId: 'team-1', name: 'ML Research', createdAt: '2024-01-15' },
    { teamId: 'team-2', name: 'Product AI', createdAt: '2024-01-20' },
    { teamId: 'team-3', name: 'Data Science', createdAt: '2024-02-01' }
  ];

  const aiModels = [
    { modelId: 'model-1', name: 'GPT-4 Turbo', type: 'LLM', provider: 'OpenAI', createdAt: '2024-01-15' },
    { modelId: 'model-2', name: 'Claude-3 Sonnet', type: 'LLM', provider: 'Anthropic', createdAt: '2024-01-20' },
    { modelId: 'model-3', name: 'Custom Vision', type: 'Computer Vision', provider: 'Internal', createdAt: '2024-02-01' },
    { modelId: 'model-4', name: 'BERT Embeddings', type: 'NLP', provider: 'HuggingFace', createdAt: '2024-02-05' }
  ];

  const aiEndpoints = [
    { endpointId: 'ep-1', modelId: 'model-1', name: 'Chat API', url: '/api/chat', teamId: 'team-2', createdAt: '2024-01-15' },
    { endpointId: 'ep-2', modelId: 'model-2', name: 'Analysis API', url: '/api/analyze', teamId: 'team-1', createdAt: '2024-01-20' },
    { endpointId: 'ep-3', modelId: 'model-3', name: 'Image Recognition', url: '/api/vision', teamId: 'team-3', createdAt: '2024-02-01' },
    { endpointId: 'ep-4', modelId: 'model-4', name: 'Embeddings API', url: '/api/embed', teamId: 'team-1', createdAt: '2024-02-05' }
  ];

  // Generate time series data for the last 24 hours
  const generateTimeSeriesData = (baseValue, variance = 0.2, points = 24) => {
    const data = [];
    const now = new Date();
    
    for (let i = points - 1; i >= 0; i--) {
      const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
      const variation = (Math.random() - 0.5) * variance;
      const value = baseValue * (1 + variation);
      
      data.push({
        timestamp: timestamp.toISOString(),
        value: Math.max(0, value),
        hour: timestamp.getHours()
      });
    }
    
    return data;
  };

  // Generate cost data
  const modelCosts = aiModels.flatMap(model => 
    generateTimeSeriesData(Math.random() * 1000 + 500, 0.3).map(point => ({
      costId: `cost-${model.modelId}-${point.timestamp}`,
      modelId: model.modelId,
      timestamp: point.timestamp,
      costCategory: Math.random() > 0.7 ? 'training' : 'inference',
      amount: point.value,
      currency: 'USD'
    }))
  );

  const endpointCosts = aiEndpoints.flatMap(endpoint => 
    generateTimeSeriesData(Math.random() * 500 + 200, 0.25).map(point => ({
      costId: `cost-${endpoint.endpointId}-${point.timestamp}`,
      endpointId: endpoint.endpointId,
      timestamp: point.timestamp,
      costCategory: 'inference',
      amount: point.value,
      currency: 'USD'
    }))
  );

  // Generate performance metrics
  const modelMetrics = aiModels.flatMap(model => {
    const latencyData = generateTimeSeriesData(Math.random() * 200 + 100, 0.4);
    const errorData = generateTimeSeriesData(Math.random() * 5 + 1, 0.6);
    const usageData = generateTimeSeriesData(Math.random() * 1000 + 500, 0.5);

    return [
      ...latencyData.map(point => ({
        metricId: `metric-${model.modelId}-latency-${point.timestamp}`,
        modelId: model.modelId,
        timestamp: point.timestamp,
        metricType: 'latency',
        value: point.value
      })),
      ...errorData.map(point => ({
        metricId: `metric-${model.modelId}-error-${point.timestamp}`,
        modelId: model.modelId,
        timestamp: point.timestamp,
        metricType: 'errorRate',
        value: Math.max(0, point.value)
      })),
      ...usageData.map(point => ({
        metricId: `metric-${model.modelId}-usage-${point.timestamp}`,
        modelId: model.modelId,
        timestamp: point.timestamp,
        metricType: 'usage',
        value: Math.floor(point.value)
      }))
    ];
  });

  const endpointMetrics = aiEndpoints.flatMap(endpoint => {
    const latencyData = generateTimeSeriesData(Math.random() * 150 + 50, 0.3);
    const errorData = generateTimeSeriesData(Math.random() * 3 + 0.5, 0.8);
    const uptimeData = generateTimeSeriesData(99.5, 0.01);

    return [
      ...latencyData.map(point => ({
        metricId: `metric-${endpoint.endpointId}-latency-${point.timestamp}`,
        endpointId: endpoint.endpointId,
        timestamp: point.timestamp,
        metricType: 'latency',
        value: point.value
      })),
      ...errorData.map(point => ({
        metricId: `metric-${endpoint.endpointId}-error-${point.timestamp}`,
        endpointId: endpoint.endpointId,
        timestamp: point.timestamp,
        metricType: 'errorRate',
        value: Math.max(0, point.value)
      })),
      ...uptimeData.map(point => ({
        metricId: `metric-${endpoint.endpointId}-uptime-${point.timestamp}`,
        endpointId: endpoint.endpointId,
        timestamp: point.timestamp,
        metricType: 'uptime',
        value: Math.min(100, point.value)
      }))
    ];
  });

  // Generate SLAs
  const slas = [
    {
      slaId: 'sla-1',
      monitoredEntityId: 'ep-1',
      monitoredEntityType: 'Endpoint',
      metricType: 'latency',
      thresholdValue: 200,
      comparisonOperator: '<',
      duration: 300,
      alertThreshold: 0.95
    },
    {
      slaId: 'sla-2',
      monitoredEntityId: 'ep-2',
      monitoredEntityType: 'Endpoint',
      metricType: 'uptime',
      thresholdValue: 99.0,
      comparisonOperator: '>',
      duration: 3600,
      alertThreshold: 0.99
    }
  ];

  // Generate alerts
  const alerts = [
    {
      alertId: 'alert-1',
      slaId: 'sla-1',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      status: 'triggered',
      details: 'Latency threshold exceeded for Chat API'
    },
    {
      alertId: 'alert-2',
      slaId: 'sla-2',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
      status: 'resolved',
      details: 'Uptime restored for Analysis API'
    }
  ];

  // Generate optimization recommendations
  const recommendations = [
    {
      id: 'rec-1',
      type: 'cost',
      title: 'Optimize GPT-4 Turbo Usage',
      description: 'Switch to GPT-3.5 Turbo for non-critical tasks to reduce costs by 40%',
      impact: 'High',
      estimatedSavings: 2400,
      category: 'Model Selection'
    },
    {
      id: 'rec-2',
      type: 'performance',
      title: 'Right-size Vision Model Instances',
      description: 'Current instances are over-provisioned. Reduce to save 25% on compute costs',
      impact: 'Medium',
      estimatedSavings: 800,
      category: 'Infrastructure'
    },
    {
      id: 'rec-3',
      type: 'cost',
      title: 'Implement Request Caching',
      description: 'Cache similar embeddings requests to reduce API calls by 30%',
      impact: 'Medium',
      estimatedSavings: 600,
      category: 'Optimization'
    }
  ];

  return {
    teams,
    aiModels,
    aiEndpoints,
    modelCosts,
    endpointCosts,
    modelMetrics,
    endpointMetrics,
    slas,
    alerts,
    recommendations
  };
};

export const mockData = generateMockData();