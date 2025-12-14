export enum AppView {
  DASHBOARD = 'DASHBOARD',
  AGE_CALC = 'AGE_CALC',
  BMI_CALC = 'BMI_CALC',
  PERCENT_CALC = 'PERCENT_CALC',
  UNIT_CONVERT = 'UNIT_CONVERT',
  DISCOUNT_CALC = 'DISCOUNT_CALC',
  ZAKAT_CALC = 'ZAKAT_CALC',
  LOAN_CALC = 'LOAN_CALC',
  SETTINGS = 'SETTINGS',
  HISTORY = 'HISTORY'
}

export interface CalculatorResult {
  title: string;
  value: string;
  detail?: string;
  timestamp: number;
}

export interface HistoryItem {
  id: string;
  tool: string;
  details: string;
  result: string;
  timestamp: number;
}

export type UnitType = 'length' | 'weight' | 'temperature';

export interface UnitDefinition {
  value: string;
  label: string;
}

export const AD_CONFIG = {
  SHOW_ADS: true,
  REFRESH_INTERVAL: 30000
};