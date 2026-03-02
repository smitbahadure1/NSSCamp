import { Camp } from '@/types';

export const mockCamps: Camp[] = [
  {
    id: '1',
    name: 'Annual Training Camp 2026',
    type: 'ATC',
    location: 'Ambernath Military Station',
    startDate: '2026-04-10',
    endDate: '2026-04-22',
    incharge: 'Lt. Col. R. Patil',
    status: 'upcoming',
    assignedCadets: ['1', '2', '3', '5', '7'],
  },
  {
    id: '2',
    name: 'Republic Day Camp',
    type: 'RDC',
    location: 'New Delhi',
    startDate: '2026-01-10',
    endDate: '2026-01-28',
    incharge: 'Maj. S. Desai',
    status: 'completed',
    assignedCadets: ['7', '5'],
  },
  {
    id: '3',
    name: 'Thal Sainik Camp',
    type: 'TSC',
    location: 'Pune Cantonment',
    startDate: '2026-03-15',
    endDate: '2026-03-25',
    incharge: 'Capt. V. Joshi',
    status: 'upcoming',
    assignedCadets: ['1', '3', '4', '6'],
  },
];

export const campTypes = ['ATC', 'RDC', 'TSC'] as const;
