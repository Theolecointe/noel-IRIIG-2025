export interface BaubleOrder {
  senderName: string;
  recipientName: string;
  recipientEmail: string;
  message: string;
  chocolateType: 'milk' | 'dark' | 'white' | 'praline';
  baubleColor: 'gold' | 'red' | 'green' | 'silver';
}

export interface NavItem {
  label: string;
  href: string;
}

export enum Step {
  DETAILS,
  MESSAGE,
  CONFIRMATION
}