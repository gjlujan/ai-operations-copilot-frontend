export type AlertItem = {
  id: number;
  severity: string;
  resource_code: string;
  resource_name: string;
  alert_type: string;
  description: string;
  status: string;
  created_at: string;
  recommended_action: string | null;
};
