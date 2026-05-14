/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Asset, Category } from './types';

export const INITIAL_ASSETS: Asset[] = [
  {
    id: '1',
    name: 'RazorPay',
    context: 'CRM + AI',
    industry: 'FinTech',
    deliveredDate: 'Apr-25',
    features: 'AI assisted Sales and CRM journey with highly interactive and intuitive CRM',
    personas: ['Sales Rep', 'CRM Admin'],
    modules: ['AI', 'SOM', 'WDF'],
    categories: ['CRM Solutions', 'AI & NowAssist', 'WDF Workflow']
  },
  {
    id: '2',
    name: 'ABCLI',
    context: 'Supply Chain',
    industry: 'BFSI',
    deliveredDate: 'Sep-25',
    features: 'LOS Supply Chain Finance',
    personas: ['Finance Officer'],
    modules: ['Portal', 'AI', 'NowAssist', 'Doc Intelligence', 'WDF'],
    categories: ['Portal Solutions', 'AI & NowAssist', 'Document Intelligence', 'WDF Workflow']
  },
  {
    id: '3',
    name: 'Federal Bank',
    context: 'Gold Loan',
    industry: 'Banking',
    deliveredDate: 'Aug-25',
    features: 'LOS Gold Loan',
    personas: ['Loan Officer'],
    modules: ['Portal', 'AI', 'NowAssist', 'Doc Intelligence', 'WDF'],
    categories: ['Portal Solutions', 'AI & NowAssist', 'Document Intelligence', 'WDF Workflow']
  },
  {
    id: '4',
    name: 'Federal Bank',
    context: 'Loan Docs',
    industry: 'Banking',
    deliveredDate: 'Sep-25',
    features: 'Loan Document Creation',
    personas: ['Admin'],
    modules: ['WDF'],
    categories: ['WDF Workflow']
  },
  {
    id: '5',
    name: 'Novel Jewels',
    context: 'SCM',
    industry: 'Retail',
    deliveredDate: 'Oct-25',
    features: 'Retail Store Management and Supply Chain - Inter Store Transfer',
    personas: ['Store Manager'],
    modules: ['WDF', 'CSM', 'Portal'],
    categories: ['WDF Workflow', 'FSO/CSM', 'Portal Solutions']
  },
  {
    id: '6',
    name: 'UltraTech',
    context: 'Dealer Credit',
    industry: 'Manufacturing',
    deliveredDate: 'Oct-25',
    features: 'LOS for Dealer credit Limit',
    personas: ['Dealer'],
    modules: ['FSO / CSM', 'IntegrationHub'],
    categories: ['FSO/CSM', 'IntegrationHub']
  },
  {
    id: '7',
    name: 'Equitas',
    context: 'Current A/C',
    industry: 'Banking',
    deliveredDate: 'Oct-25',
    features: 'Current Account Journey for proprietor and retail',
    personas: ['Customer'],
    modules: ['FSO / CSM', 'IntegrationHub', 'AI', 'NowAssist', 'Doc Intelligence'],
    categories: ['FSO/CSM', 'IntegrationHub', 'AI & NowAssist', 'Document Intelligence']
  },
  {
    id: '8',
    name: 'Indian Bank',
    context: 'Banking',
    industry: 'Banking',
    deliveredDate: 'Jan-25',
    features: 'Current Account Journey for proprietor and retail',
    personas: ['Customer'],
    modules: ['FSO / CSM', 'IntegrationHub', 'AI', 'NowAssist', 'Doc Intelligence'],
    categories: ['FSO/CSM', 'IntegrationHub', 'AI & NowAssist', 'Document Intelligence']
  },
  {
    id: '9',
    name: 'Karnataka Bank',
    context: 'CSM',
    industry: 'Banking',
    deliveredDate: 'May-26',
    features: 'Customer Service Requests - DIY & Assisted',
    personas: ['Agent', 'Customer'],
    modules: ['CSM', 'IntegrationHub', 'AI', 'NowAssist'],
    categories: ['FSO/CSM', 'IntegrationHub', 'AI & NowAssist']
  },
  {
    id: '10',
    name: 'Jio BP',
    context: 'Customer Service',
    industry: 'Retail',
    deliveredDate: 'Jun-25',
    features: 'Customer Service Requests - DIY & Assisted',
    personas: ['Agent'],
    modules: ['CSM'],
    categories: ['FSO/CSM']
  },
  {
    id: '11',
    name: 'Bank of Phillipines Islands',
    context: 'Banking',
    industry: 'Banking',
    deliveredDate: 'May-26',
    features: 'Corporate Loan Servicing',
    personas: ['Admin'],
    modules: ['FSO / CSM', 'IntegrationHub', 'AI', 'Document Intelligence'],
    categories: ['FSO/CSM', 'IntegrationHub', 'AI & NowAssist', 'Document Intelligence']
  },
  {
    id: '12',
    name: 'ACT',
    context: 'Field Service',
    industry: 'Telecom',
    deliveredDate: 'May-25',
    features: 'CRM and Field Service Management',
    personas: ['Field Agent'],
    modules: ['Now Mobile', 'Field Service Management', 'CSM', 'CRM'],
    categories: ['Field Service', 'FSO/CSM', 'CRM Solutions']
  },
  {
    id: '13',
    name: 'TATA Steel',
    context: 'Invoice',
    industry: 'Manufacturing',
    deliveredDate: 'Jan-26',
    features: 'Invoice and Order servicing',
    personas: ['Vendor'],
    modules: ['MCO', 'AI', 'Document Intelligence', 'NowAssist'],
    categories: ['AI & NowAssist', 'Document Intelligence']
  },
  {
    id: '14',
    name: 'L&T',
    context: 'CSM',
    industry: 'Construction',
    deliveredDate: 'Feb-26',
    features: 'CSM',
    personas: ['Agent'],
    modules: ['MCO', 'AI', 'Document Intelligence', 'NowAssist'],
    categories: ['FSO/CSM', 'AI & NowAssist', 'Document Intelligence']
  },
  {
    id: '15',
    name: 'Punawala Fincorp',
    context: 'BFSI',
    industry: 'BFSI',
    deliveredDate: 'Jan-26',
    features: 'Personal Loan',
    personas: ['Customer'],
    modules: ['Portal', 'WDF'],
    categories: ['Portal Solutions', 'WDF Workflow']
  },
  {
    id: '16',
    name: 'BAGIC',
    context: 'Policy Service',
    industry: 'Insurance',
    deliveredDate: 'Oct-25',
    features: 'Customer Policy Servicing',
    personas: ['Customer'],
    modules: ['FSO', 'WDF', 'AI', 'Doc Intelligence'],
    categories: ['FSO/CSM', 'WDF Workflow', 'AI & NowAssist', 'Document Intelligence']
  },
  {
    id: '17',
    name: 'Smart Aggregator',
    context: 'Insurance',
    industry: 'Insurance',
    deliveredDate: 'Nov-25',
    features: 'Aggregator Platform',
    personas: ['User'],
    modules: ['Portal', 'WDF'],
    categories: ['Portal Solutions', 'WDF Workflow']
  },
  {
    id: '18',
    name: 'Smart Assurance',
    context: 'Insurance',
    industry: 'Insurance',
    deliveredDate: 'Dec-25',
    features: 'Assurance Platform',
    personas: ['User'],
    modules: ['Portal', 'WDF'],
    categories: ['Portal Solutions', 'WDF Workflow']
  },
  {
    id: '19',
    name: 'Loan Origination',
    context: 'AI',
    industry: 'ServiceNow GTM',
    deliveredDate: 'May-25',
    features: 'Mobile First AI platform to collect, validate and onboard',
    personas: ['Sales'],
    modules: ['AI lens', 'Now Mobile', 'WDF', 'Doc Intelligence', 'NowAssist'],
    categories: ['AI & NowAssist', 'Document Intelligence', 'WDF Workflow']
  }
];

export const CATEGORY_COLORS: Record<Category, string> = {
  'AI & NowAssist': 'bg-indigo-100 text-indigo-700 border-indigo-200',
  'Portal Solutions': 'bg-teal-100 text-teal-700 border-teal-200',
  'WDF Workflow': 'bg-orange-100 text-orange-700 border-orange-200',
  'Document Intelligence': 'bg-blue-100 text-blue-700 border-blue-200',
  'FSO/CSM': 'bg-green-100 text-green-700 border-green-200',
  'IntegrationHub': 'bg-amber-100 text-amber-700 border-amber-200',
  'CRM Solutions': 'bg-rose-100 text-rose-700 border-rose-200',
  'Field Service': 'bg-stone-100 text-stone-700 border-stone-200',
};
