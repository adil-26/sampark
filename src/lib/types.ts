export type LeadStatus = "New" | "Negotiation" | "Discussion" | "Qualified" | "Won" | "Lost";

export type Lead = {
  id: string;
  name: string;
  contact: string;
  phone: string;
  owner: string;
  createdAt: string;
  status: LeadStatus;
  label: string;
};

export type DashboardGraphType = "donut" | "bar" | "area";

export type DashboardConfig = {
  id: string;
  label: string;
  openTasks: number;
  events: number;
  due: string;
  graphType: DashboardGraphType;
  ticketColor: string;
};

export type AppDb = {
  leads: Lead[];
  dashboards: DashboardConfig[];
};
