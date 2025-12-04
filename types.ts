import React from 'react';

export type EventType = 'Individual' | 'Team';

export interface EventData {
  id: string;
  title: string;
  type: EventType;
  price: number;
  description: string;
  rules: string[];
  iconName: string; // We will map string names to Lucide icons
  imageUrl: string;
  participants?: string; // e.g., "2-4 members"
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  // Made children optional as some specific modals generate their own content
  children?: React.ReactNode;
  title?: string;
}