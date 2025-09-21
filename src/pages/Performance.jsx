import React, { useMemo, useState } from 'react';
import { Clock, TrendingUp, Activity, AlertCircle } from 'lucide-react';
import MetricCard from '../components/MetricCard';
import CostChart from '../components/CostChart';
import DataTable from '../components/DataTable';
import AlertNotification from '../components/AlertNotification';
import { mockData } from '../data/mockData';

const Performance = () => {
  const [selectedMetric, setSelectedMetric] = useState('latency');

  // Calculate performance metrics
  const performanceMetrics = useMemo(() => {
    const now = new Date();
    const last24h = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    // Latency metrics
    const latencyMetrics = mockData.endpointMetrics
      .filter(metric => metric.metricType === 'latency' && new Date(metric.timestamp) >= last24h);
    const avgLatency = latencyMetrics.length > 0 
      ? latencyMetrics.reduce((sum, metric) => sum + metric.value, 0) / latencyMetrics.length 
      : 0;

    // Error rate metrics
    const errorMetrics = mockData.endpointMetrics
      .filter(metric => metric.metricType === 'errorRate' && new Date(metric.timestamp) >= last24h);
    const avgErrorRate = errorMetrics.length > 0 
      ? errorMetrics.reduce((sum, metric) => sum + metric.value, 0) / errorMetrics.length 
      : 0;

    // Uptime metrics
    const uptimeMetrics = mockData.endpointMetrics
      .filter(metric => metric.metricType === 'uptime' && new Date(metric.timestamp) >= last24h);
    const avgUptime = uptimeMetrics.length > 0 
      ? uptimeMetrics.reduce((sum, metric) => sum + metric.value, 0) / uptimeMetrics.length 
      : 0;

    // Usage metrics
    const usageMetrics = mockData.modelMetrics
      .filter(metric => metric.metricType === 'usage' && new Date(metric.timestamp) >= last24h);
    const totalUsage = usageMetrics.reduce((sum, metric) => sum + metric.value, 0);

    return {
      avgLatency,
      avgErrorRate,
      avgUptime,
      totalUsage
    };
  }, []);

  // Time series data for selected metric
  const timeSeriesData = useMemo(() => {
    const hourlyData = {};
    
    const metricsToAnalyze = selectedMetric === 'usage' 
      ? mockData.modelMetrics.filter(m => m.metricType === selectedMetric)
      : mockData.endpointMetrics.filter(m => m.metricType === selectedMetric);

    metricsToAnalyze.forEach(metric => {
      const hour = new Date(metric.timestamp).getHours();
      const key = `${hour}:00`;
      if (!hourlyData[key]) {
        hourlyData[key] = { total: 0, count: 0 };
      }
      hourlyData[key].total += metric.value;
      hourlyData[key].count += 1;
    });

    return Object.entries(hourlyData)
      .map(([hour, data]) => ({
        name: hour,
        value: selectedMetric === 'usage' ? data.total : data.total / data.count
      }))
      .sort((a, b) => parseInt(a.name) - parseInt(b.name));
  }, [selectedMetric]);

  // Performance by endpoint
  const performanceByEndpoint = useMemo(() => {
    const endpointMetrics = {};
    
    mockData.endpointMetrics.forEach(metric => {
      if (!endpointMetrics[metric.endpointId]) {
        endpointMetrics[metric.endpointId] = {
          latency: [],
          errorRate: [],
          uptime: []
        };
      }
      endpointMetrics[metric.endpointId][metric.metricType].push(metric.value);
    });

    return Object.entries(endpointMetrics).map(([endpointId, metrics]) => {
      const endpoint = mockData.aiEndpoints.find(e => e.endpointId === endpointId);
      const avgLatency = metrics.latency.length > 0 
        ? metrics.latency.reduce((a, b) => a + b, 0) / metrics.latency.length 
        : 0;
      const avgErrorRate = metrics.errorRate.length > 0 
        ? metrics.errorRate.reduce((a, b) => a + b, 0) / metrics.errorRate.length 
        : 0;
      const avgUptime = metrics.uptime.length > 0 
        ? metrics.uptime.reduce((a, b) => a + b, 0) / metrics.uptime.length 
        : 0;

      return {
        endpointId,
        name: endpoint ? endpoint.name : 'Unknown',
        avgLatency,
        avgErrorRate,
        avgUptime,
        status: avgUptime >= 99.5 ? 'Healthy' : avgUptime >= 99.0 ? 'Warning' : 'Critical'
      };
    });
  }, []);

  // Performance anomalies
  const anomalies = useMemo(() => {
    const anomalies = [];
    
    // Check for high latency anomalies
    const highLatencyMetrics = mockData.endpointMetrics
      .filter(metric => metric.metricType === 'latency' && metric.value > 300);
    
    highLatencyMetrics.forEach(metric => {
      const endpoint = mockData.aiEndpoints.find(e => e.endpointId === metric.endpointId);
      anomalies.push({
        id: `anomaly-${metric.metricId}`,
        type: 'High Latency',
        endpoint: endpoint ? endpoint.name : 'Unknown',
        value: metric.value,
        timestamp: metric.timestamp,
        severity: metric.value > 500 ? 'Critical' : 'Warning'
      });
    });

    // Check for high error rate anomalies
    const highErrorMetrics = mockData.endpointMetrics
      .filter(metric => metric.metricType === 'errorRate' && metric.value > 5);
    
    highErrorMetrics.forEach(metric => {
      const endpoint = mockData.aiEndpoints.find(e => e.endpointId === metric.endpointId);
      anomalies.push({
        id: `anomaly-${metric.metricId}`,
        type: 'High Error Rate',
        endpoint: endpoint ? endpoint.name : 'Unknown',
        value: metric.value,
        timestamp: metric.timestamp,
        severity: metric.value > 10 ? 'Critical' : 'Warning'
      });
    });

    return anomalies.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }, []);

  const endpointTableColumns = [
    { key: 'name', label: 'Endpoint' },
    { 
      key: 'avgLatency', 
      label: 'Avg Latency (ms)',
      render: (value) => value.toFixed(2)
    },
    { 
      key: 'avgErrorRate', 
      label: 'Error Rate (%)',
      render: (value) => value.toFixed(2)
    },
    { 
      key: 'avgUptime', 
      label: 'Uptime (%)',
      render: (value) => value.toFixed(2)
    },
    { 
      key: 'status', 
      label: 'Status',
      render: (value) => (
        <span className={`
          px-2 py-1 text-xs font-medium rounded-full
          ${value === 'Healthy' ? 'bg-success/10 text-success border border-success/20' : ''}
          ${value === 'Warning' ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' : ''}
          ${value === 'Critical' ? 'bg-error/10 text-error border border-error/20' : ''}
        `}>
          {value}
        </span>
      )
    }
  ];

  const anomalyTableColumns = [
    { key: 'type', label: 'Type' },
    { key: 'endpoint', label: 'Endpoint' },
    { 
      key: 'value', 
      label: 'Value',
      render: (value, item) => item.type.includes('Latency') ? `${value.toFixed(2)}ms` : `${value.toFixed(2)}%`
    },
    { 
      key: 'severity', 
      label: 'Severity',
      render: (value) => (
        <span className={`
          px-2 py-1 text-xs font-medium rounded-full
          ${value === 'Critical' ? 'bg-error/10 text-error border border-error/20' : 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20'}
        `}>
          {value}
        </span>
      )
    },
    { 
      key: 'timestamp', 
      label: 'Detected',
      render: (value) => new Date(value).toLocaleString()
    }
  ];

  return (
    <div className="space-y-6">
      {/* Performance Alerts */}
      {anomalies.length > 0 && (
        <AlertNotification
          type="warning"
          title="Performance Anomalies Detected"
          message={`${anomalies.length} anomalies detected in the last 24 hours`}
        />
      )}

      {/* Metric Selection */}
      <div className="flex flex-wrap items-center gap-4 p-4 bg-surface rounded-lg border border-gray-700">
        <Activity className="w-5 h-5 text-text-secondary" />
        <div className="flex items-center space-x-2">
          <label className="text-sm text-text-secondary">Metric:</label>
          <select 
            value={selectedMetric}
            onChange={(e) => setSelectedMetric(e.target.value)}
            className="px-3 py-1 bg-bg border border-gray-600 rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="latency">Latency</option>
            <option value="errorRate">Error Rate</option>
            <option value="uptime">Uptime</option>
            <option value="usage">Usage</option>
          </select>
        </div>
      </div>

      {/* Performance Overview Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Avg Latency"
          value={`${performanceMetrics.avgLatency.toFixed(0)}ms`}
          trend="-5.3%"
          trendDirection="down"
          variant="success"
          icon={Clock}
        />
        
        <MetricCard
          title="Error Rate"
          value={`${performanceMetrics.avgErrorRate.toFixed(2)}%`}
          trend="+0.8%"
          trendDirection="up"
          variant="error"
          icon={AlertCircle}
        />
        
        <MetricCard
          title="Uptime"
          value={`${performanceMetrics.avgUptime.toFixed(2)}%`}
          trend="+0.1%"
          trendDirection="up"
          variant="success"
          icon={Activity}
        />
        
        <MetricCard
          title="Total Requests"
          value={performanceMetrics.totalUsage.toLocaleString()}
          trend="+18.2%"
          trendDirection="up"
          variant="primary"
          icon={TrendingUp}
        />
      </div>

      {/* Performance Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CostChart
          data={timeSeriesData}
          type="line"
          title={`${selectedMetric.charAt(0).toUpperCase() + selectedMetric.slice(1)} Over Time`}
          height={300}
        />
        
        <CostChart
          data={performanceByEndpoint.map(ep => ({
            name: ep.name,
            value: selectedMetric === 'latency' ? ep.avgLatency : 
                   selectedMetric === 'errorRate' ? ep.avgErrorRate :
                   selectedMetric === 'uptime' ? ep.avgUptime : 0
          }))}
          type="bar"
          title={`${selectedMetric.charAt(0).toUpperCase() + selectedMetric.slice(1)} by Endpoint`}
          height={300}
        />
      </div>

      {/* Performance Tables */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <DataTable
          title="Endpoint Performance Summary"
          data={performanceByEndpoint}
          columns={endpointTableColumns}
          searchable={true}
          sortable={true}
          pageSize={10}
        />
        
        <DataTable
          title="Performance Anomalies"
          data={anomalies}
          columns={anomalyTableColumns}
          searchable={true}
          sortable={true}
          pageSize={10}
        />
      </div>
    </div>
  );
};

export default Performance;