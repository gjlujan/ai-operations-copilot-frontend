export type ResourceItem = {
  id: number;
  code: string;
  name: string;
  type: string;
  status: string;
  has_open_alert: boolean;
  max_alert_severity: string | null;
  last_measurement: string | null;
};
