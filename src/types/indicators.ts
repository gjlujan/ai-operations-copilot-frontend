export type OperationalSummary = {
  open_alerts: number;
  critical_alerts: number;
  monitored_resources: number;
  resources_with_alerts: number;
  system_status: string;
  last_updated: string;
};

export type Indicators = {
  open_alerts: number;
  critical_alerts: number;
  monitored_resources: number;
  resources_with_alerts: number;
  resources_with_alert_percentage: number;
  generated_recommendations: number;
  last_copilot_query: string | null;
  session_estimated_cost_usd: number;
};
