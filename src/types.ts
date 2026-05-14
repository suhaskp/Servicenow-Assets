/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Industry = 
  | 'Banking' 
  | 'Insurance' 
  | 'BFSI' 
  | 'Manufacturing' 
  | 'Construction' 
  | 'Retail' 
  | 'Telecom' 
  | 'FinTech' 
  | 'ServiceNow GTM';

export type Category = 
  | 'AI & NowAssist'
  | 'Portal Solutions'
  | 'WDF Workflow'
  | 'Document Intelligence'
  | 'FSO/CSM'
  | 'IntegrationHub'
  | 'CRM Solutions'
  | 'Field Service';

export interface Asset {
  id: string;
  name: string;
  context: string; // e.g., "(Gold Loan)" or "(SCM)"
  industry: Industry;
  deliveredDate?: string; // Sep-25 format
  features: string;
  personas: string[];
  modules: string[]; // These are the "pills"
  categories: Category[]; // To map to the key feature categories
}

export interface IndustryGroup {
  name: Industry;
  color: string; // Tailwind class
  bgColor: string; // Tailwind class
  assets: Asset[];
}
