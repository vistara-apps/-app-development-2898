import React, { useMemo, useState } from 'react';
import { Bell, CheckCircle, AlertTriangle, Clock, Settings } from 'lucide-react';
import MetricCard from '../components/MetricCard';
import DataTable from '../components/DataTable';
import AlertNotification from '../components/AlertNotification';
import { mockData } from '../data/mockData';

const Alerts = () => {
  const [selectedSeverity, setSelectedSeverity] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  // Calculate alert metrics
  const alertMetrics = useMemo(() => {
    const activeAlerts = mockData.alerts.filter(alert => alert.status === 'triggered');
    const resolvedAlerts = mockData.alerts.filter(alert => alert.status === 'resolved');
    const totalSLAs = mockData.slas.length;
    
    // Calculate SLA compliance rate
    const slaCompliance = totalSLAs > 0 ? ((totalSLAs - activeAlerts.length) / totalSLAs) * 100 : 100;

    return {
      activeAlerts: activeAlerts.length,
      resolvedAlerts: resolvedAlerts.length,
      totalSLAs,
      slaCompliance
    };
  }, []);

  // Enhanced alerts data with additional context
  const enhancedAlerts = useMemo(() => {
    return mockData.alerts.map(alert => {
      const sla = mockData.slas.find(s => s.slaId === alert.slaId);
      const endpoint = sla ? mockData.aiEndpoints.find(e => e.endpointId === sla.monitoredEntityId) : null;
      const team = endpoint ? mockData.teams.find(t => t.teamId === endpoint.teamId) : null;

      // Determine severity based on SLA threshold and metric type
      let severity = 'Medium';
      if (sla) {
        if (sla.metricType === 'uptime' && sla.thresholdValue >= 99.5) severity = 'High';
        if (sla.metricType === 'latency' && sla.thresholdValue <= 100) severity = 'High';
        if (sla.metricType === 'errorRate' && sla.thresholdValue <= 1) severity = 'High';
      }

      return {
        ...alert,
        entityName: endpoint ? endpoint.name : 'Unknown',
        teamName: team ? team.name : 'Unknown',
        metricType: sla ? sla.metricType : 'Unknown',
        threshold: sla ? sla.thresholdValue : 'N/A',
        severity,
        duration: alert.status === 'resolved' 
          ? 'Resolved' 
          : Math.floor((new Date() - new Date(alert.timestamp)) / (1000 * 60)) + ' min'
      };
    });
  }, []);

  // Filter alerts based on selected criteria
  const filteredAlerts = useMemo(() => {
    return enhancedAlerts.filter(alert => {
      const severityMatch = selectedSeverity === 'all' || alert.severity.toLowerCase() === selectedSeverity;
      const statusMatch = selectedStatus === 'all' || alert.status === selectedStatus;
      return severityMatch && statusMatch;
    });
  }, [enhancedAlerts, selectedSeverity, selectedStatus]);

  // SLA monitoring data
  const slaData = useMemo(() => {
    return mockData.slas.map(sla => {
      const entity = mockData.aiEndpoints.find(e => e.endpointId === sla.monitoredEntityId);
      const relatedAlerts = mockData.alerts.filter(a => a.slaId === sla.slaId);
      const activeAlert = relatedAlerts.find(a => a.status === 'triggered');
      
      // Calculate current compliance status
      const isCompliant = !activeAlert;
      
      return {
        ...sla,
        entityName: entity ? entity.name : 'Unknown',
        status: isCompliant ? 'Compliant' : 'Breach',
        alertCount: relatedAlerts.length,
        lastBreach: relatedAlerts.length > 0 
          ? new Date(Math.max(...relatedAlerts.map(a => new Date(a.timestamp)))).toLocaleString()
          : 'Never'
      };
    });
  }, []);

  const alertTableColumns = [
    { 
      key: 'severity', 
      label: 'Severity',
      render: (value) => (
        <span className={`
          px-2 py-1 text-xs font-medium rounded-full
          ${value === 'High' ? 'bg-error/10 text-error border border-error/20' : ''}
          ${value === 'Medium' ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' : ''}
          ${value === 'Low' ? 'bg-success/10 text-success border border-success/20' : ''}
        `}>
          {value}
        </span>
      )
    },
    { key: 'entityName', label: 'Endpoint' },
    { key: 'metricType', label: 'Metric' },
    { key: 'details', label: 'Description' },
    { 
      key: 'status', 
      label: 'Status',
      render: (value) => (
        <span className={`
          px-2 py-1 text-xs font-medium rounded-full
          ${value === 'triggered' ? 'bg-error/10 text-error border border-error/20' : 'bg-success/10 text-success border border-success/20'}
        `}>
          {value === 'triggered' ? 'Active' : 'Resolved'}
        </span>
      )
    },
    { key: 'duration', label: 'Duration' },
    { 
      key: 'timestamp', 
      label: 'Triggered',
      render: (value) => new Date(value).toLocaleString()
    }
  ];

  const slaTableColumns = [
    { key: 'entityName', label: 'Endpoint' },
    { key: 'metricType', label: 'Metric' },
    { 
      key: 'thresholdValue', 
      label: 'Threshold',
      render: (value, item) => {
        const unit = item.metricType === 'latency' ? 'ms' : 
                    item.metricType === 'uptime' ? '%' : 
                    item.metricType === 'errorRate' ? '%' : '';
        return `${value}${unit}`;
      }
    },
    { 
      key: 'status', 
      label: 'Status',
      render: (value) => (
        <span className={`
          px-2 py-1 text-xs font-medium rounded-full
          ${value === 'Compliant' ? 'bg-success/10 text-success border border-success/20' : 'bg-error/10 text-error border border-error/20'}
        `}>
          {value}
        </span>
      )
    },
    { key: 'alertCount', label: 'Total Alerts' },
    { key: 'lastBreach', label: 'Last Breach' }
  ];

  return (
    <div className="space-y-6">
      {/* Active Alerts Notification */}
      {alertMetrics.activeAlerts > 0 && (
        <AlertNotification
          type="error"
          title={`${alertMetrics.activeAlerts} Active Alert${alertMetrics.activeAlerts > 1 ? 's' : ''}`}
          message="Immediate attention required for SLA breaches"
        />
      )}

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4 p-4 bg-surface rounded-lg border border-gray-700">
        <Settings className="w-5 h-5 text-text-secondary" />
        
        <div className="flex items-center space-x-2">
          <label className="text-sm text-text-secondary">Severity:</label>
          <select 
            value={selectedSeverity}
            onChange={(e) => setSelectedSeverity(e.target.value)}
            className="px-3 py-1 bg-bg border border-gray-600 rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Severities</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>

        <div className="flex items-center space-x-2">
          <label className="text-sm text-text-secondary">Status:</label>
          <select 
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-1 bg-bg border border-gray-600 rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Statuses</option>
            <option value="triggered">Active</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>
      </div>

      {/* Alert Overview Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Active Alerts"
          value={alertMetrics.activeAlerts}
          subtitle={`${alertMetrics.resolvedAlerts} resolved`}
          variant="error"
          icon={Bell}
        />
        
        <MetricCard
          title="SLA Compliance"
          value={`${alertMetrics.slaCompliance.toFixed(1)}%`}
          trend="+2.1%"
          trendDirection="up"
          variant="success"
          icon={CheckCircle}
        />
        
        <MetricCard
          title="Total SLAs"
          value={alertMetrics.totalSLAs}
          subtitle="Monitored endpoints"
          variant="primary"
          icon={AlertTriangle}
        />
        
        <MetricCard
          title="Avg Resolution Time"
          value="18 min"
          trend="-8.5%"
          trendDirection="down"
          variant="accent"
          icon={Clock}
        />
      </div>

      {/* Alert and SLA Tables */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <DataTable
          title={`Alert History (${filteredAlerts.length})`}
          data={filteredAlerts}
          columns={alertTableColumns}
          searchable={true}
          sortable={true}
          pageSize={10}
        />
        
        <DataTable
          title="SLA Monitoring"
          data={slaData}
          columns={slaTableColumns}
          searchable={true}
          sortable={true}
          pageSize={10}
        />
      </div>

      {/* SLA Configuration Helper */}
      <div className="bg-surface border border-gray-700 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">
          SLA Configuration Guide
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="p-4 bg-bg rounded-lg">
            <h4 className="font-medium text-primary mb-2">Latency SLAs</h4>
            <p className="text-text-secondary">
              Set thresholds for response times to ensure optimal user experience. 
              Recommended: &lt;200ms for critical APIs.
            </p>
          </div>
          <div className="p-4 bg-bg rounded-lg">
            <h4 className="font-medium text-accent mb-2">Uptime SLAs</h4>
            <p className="text-text-secondary">
              Monitor service availability. Industry standard: 99.9% uptime 
              allows for ~8.76 hours of downtime per year.
            </p>
          </div>
          <div className="p-4 bg-bg rounded-lg">
            <h4 className="font-medium text-success mb-2">Error Rate SLAs</h4>
            <p className="text-text-secondary">
              Track failure rates to maintain service quality. 
              Recommended: &lt;1% error rate for production systems.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Alerts;