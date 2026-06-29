/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
  status: 'Received' | 'Assigned' | 'Processing';
}

export interface QuoteItem {
  id: string;
  category: string;
  description: string;
  quantity: number;
  unit: string;
}

export interface QuoteRequest {
  id: string;
  rfqNumber: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  sector: string;
  division: string;
  neededBy: string;
  deliveryAddress: string;
  additionalDetails: string;
  items: QuoteItem[];
  createdAt: string;
  status: 'Under Review' | 'Sourcing Active' | 'Quotation Sent';
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Procurement' | 'Branding' | 'HVAC' | 'Industrial' | 'Corporate';
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  date: string;
  readTime: string;
  imageUrl: string;
  tags: string[];
}

export interface Project {
  id: string;
  title: string;
  client: string;
  division: string;
  category: string;
  description: string;
  status: string;
  imageUrl: string;
  year: string;
  metrics?: { label: string; value: string };
}
