import React, { useState } from 'react';
import { Settings as SettingsIcon, Save, Bell, DollarSign, Monitor, Users } from 'lucide-react';
import AlertNotification from '../components/AlertNotification';

const Settings = () => {
  const [saveMessage, setSaveMessage] = useState('');
  const [settings, setSettings] = useState({
    // Notification settings
    emailNotifications: true,
    slackNotifications: false,
    webhookUrl: '',
    alertThreshold: 'medium',
    
    // Cost settings
    costAlertThreshold: 1000,
    budgetLimit: 5000,
    currency: 'USD',
    costReportFrequency: 'weekly',
    
    // Performance settings
    latencyThreshold: 200,
    errorRateThreshold: 5,
    uptimeThreshold: 99.5,
    dataRetention: 30,
    
    // Team settings
    defaultTeam: '',
    autoAssignments: true,
    teamNotifications: true
  });

  const handleSave = () => {
    // Simulate saving settings
    setSaveMessage('Settings saved successfully!');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleInputChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-6">
      {/* Save confirmation */}
      {saveMessage && (
        <AlertNotification
          type="success"
          title="Success"
          message={saveMessage}
          onClose={() => setSaveMessage('')}
        />
      )}

      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Settings</h1>
          <p className="text-text-secondary mt-1">Configure your Aether Monitor preferences</p>
        </div>
        <button
          onClick={handleSave}
          className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
        >
          <Save className="w-4 h-4" />
          <span>Save Changes</span>
        </button>
      </div>

      {/* Settings Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Notification Settings */}
        <div className="bg-surface border border-gray-700 rounded-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Bell className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold text-text-primary">Notifications</h3>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm text-text-primary">Email Notifications</label>
              <input
                type="checkbox"
                checked={settings.emailNotifications}
                onChange={(e) => handleInputChange('emailNotifications', e.target.checked)}
                className="w-4 h-4 rounded border-gray-600 focus:ring-primary"
              />
            </div>
            
            <div className="flex items-center justify-between">
              <label className="text-sm text-text-primary">Slack Notifications</label>
              <input
                type="checkbox"
                checked={settings.slackNotifications}
                onChange={(e) => handleInputChange('slackNotifications', e.target.checked)}
                className="w-4 h-4 rounded border-gray-600 focus:ring-primary"
              />
            </div>
            
            <div>
              <label className="block text-sm text-text-primary mb-2">Webhook URL</label>
              <input
                type="url"
                value={settings.webhookUrl}
                onChange={(e) => handleInputChange('webhookUrl', e.target.value)}
                placeholder="https://hooks.slack.com/..."
                className="w-full px-3 py-2 bg-bg border border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            
            <div>
              <label className="block text-sm text-text-primary mb-2">Alert Threshold</label>
              <select
                value={settings.alertThreshold}
                onChange={(e) => handleInputChange('alertThreshold', e.target.value)}
                className="w-full px-3 py-2 bg-bg border border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical Only</option>
              </select>
            </div>
          </div>
        </div>

        {/* Cost Settings */}
        <div className="bg-surface border border-gray-700 rounded-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <DollarSign className="w-5 h-5 text-success" />
            <h3 className="text-lg font-semibold text-text-primary">Cost Management</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-text-primary mb-2">Cost Alert Threshold ($)</label>
              <input
                type="number"
                value={settings.costAlertThreshold}
                onChange={(e) => handleInputChange('costAlertThreshold', parseInt(e.target.value))}
                className="w-full px-3 py-2 bg-bg border border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            
            <div>
              <label className="block text-sm text-text-primary mb-2">Monthly Budget Limit ($)</label>
              <input
                type="number"
                value={settings.budgetLimit}
                onChange={(e) => handleInputChange('budgetLimit', parseInt(e.target.value))}
                className="w-full px-3 py-2 bg-bg border border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            
            <div>
              <label className="block text-sm text-text-primary mb-2">Currency</label>
              <select
                value={settings.currency}
                onChange={(e) => handleInputChange('currency', e.target.value)}
                className="w-full px-3 py-2 bg-bg border border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
                <option value="JPY">JPY (¥)</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm text-text-primary mb-2">Cost Report Frequency</label>
              <select
                value={settings.costReportFrequency}
                onChange={(e) => handleInputChange('costReportFrequency', e.target.value)}
                className="w-full px-3 py-2 bg-bg border border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>
          </div>
        </div>

        {/* Performance Settings */}
        <div className="bg-surface border border-gray-700 rounded-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Monitor className="w-5 h-5 text-accent" />
            <h3 className="text-lg font-semibold text-text-primary">Performance Monitoring</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-text-primary mb-2">Latency Threshold (ms)</label>
              <input
                type="number"
                value={settings.latencyThreshold}
                onChange={(e) => handleInputChange('latencyThreshold', parseInt(e.target.value))}
                className="w-full px-3 py-2 bg-bg border border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            
            <div>
              <label className="block text-sm text-text-primary mb-2">Error Rate Threshold (%)</label>
              <input
                type="number"
                step="0.1"
                value={settings.errorRateThreshold}
                onChange={(e) => handleInputChange('errorRateThreshold', parseFloat(e.target.value))}
                className="w-full px-3 py-2 bg-bg border border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            
            <div>
              <label className="block text-sm text-text-primary mb-2">Minimum Uptime (%)</label>
              <input
                type="number"
                step="0.1"
                value={settings.uptimeThreshold}
                onChange={(e) => handleInputChange('uptimeThreshold', parseFloat(e.target.value))}
                className="w-full px-3 py-2 bg-bg border border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            
            <div>
              <label className="block text-sm text-text-primary mb-2">Data Retention (days)</label>
              <select
                value={settings.dataRetention}
                onChange={(e) => handleInputChange('dataRetention', parseInt(e.target.value))}
                className="w-full px-3 py-2 bg-bg border border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value={7}>7 days</option>
                <option value={30}>30 days</option>
                <option value={90}>90 days</option>
                <option value={365}>1 year</option>
              </select>
            </div>
          </div>
        </div>

        {/* Team Settings */}
        <div className="bg-surface border border-gray-700 rounded-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Users className="w-5 h-5 text-yellow-500" />
            <h3 className="text-lg font-semibold text-text-primary">Team Management</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-text-primary mb-2">Default Team</label>
              <select
                value={settings.defaultTeam}
                onChange={(e) => handleInputChange('defaultTeam', e.target.value)}
                className="w-full px-3 py-2 bg-bg border border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Select a team...</option>
                <option value="team-1">ML Research</option>
                <option value="team-2">Product AI</option>
                <option value="team-3">Data Science</option>
              </select>
            </div>
            
            <div className="flex items-center justify-between">
              <label className="text-sm text-text-primary">Auto-assign New Endpoints</label>
              <input
                type="checkbox"
                checked={settings.autoAssignments}
                onChange={(e) => handleInputChange('autoAssignments', e.target.checked)}
                className="w-4 h-4 rounded border-gray-600 focus:ring-primary"
              />
            </div>
            
            <div className="flex items-center justify-between">
              <label className="text-sm text-text-primary">Team-based Notifications</label>
              <input
                type="checkbox"
                checked={settings.teamNotifications}
                onChange={(e) => handleInputChange('teamNotifications', e.target.checked)}
                className="w-4 h-4 rounded border-gray-600 focus:ring-primary"
              />
            </div>
          </div>
        </div>
      </div>

      {/* API Configuration Section */}
      <div className="bg-surface border border-gray-700 rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <SettingsIcon className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold text-text-primary">API Configuration</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-text-primary">Cloud Provider Integrations</h4>
            
            <div>
              <label className="block text-sm text-text-secondary mb-2">AWS Access Key</label>
              <input
                type="password"
                placeholder="AKIA..."
                className="w-full px-3 py-2 bg-bg border border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            
            <div>
              <label className="block text-sm text-text-secondary mb-2">Azure Subscription ID</label>
              <input
                type="password"
                placeholder="12345678-1234-1234-1234-123456789abc"
                className="w-full px-3 py-2 bg-bg border border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            
            <div>
              <label className="block text-sm text-text-secondary mb-2">GCP Project ID</label>
              <input
                type="text"
                placeholder="my-gcp-project"
                className="w-full px-3 py-2 bg-bg border border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-text-primary">LLM Provider APIs</h4>
            
            <div>
              <label className="block text-sm text-text-secondary mb-2">OpenAI API Key</label>
              <input
                type="password"
                placeholder="sk-..."
                className="w-full px-3 py-2 bg-bg border border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            
            <div>
              <label className="block text-sm text-text-secondary mb-2">Anthropic API Key</label>
              <input
                type="password"
                placeholder="ant-..."
                className="w-full px-3 py-2 bg-bg border border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            
            <div>
              <label className="block text-sm text-text-secondary mb-2">HuggingFace Token</label>
              <input
                type="password"
                placeholder="hf_..."
                className="w-full px-3 py-2 bg-bg border border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </div>
        
        <div className="mt-6 p-4 bg-primary/10 border border-primary/20 rounded-lg">
          <p className="text-sm text-primary">
            <strong>Security Note:</strong> All API keys are encrypted and stored securely. 
            They are only used to fetch monitoring data and cost information.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Settings;