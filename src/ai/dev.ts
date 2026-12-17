import { config } from 'dotenv';
try {
  config();
} catch (error) {
  console.error('Error loading dotenv configuration in ai/dev:', error);
}

import '@/ai/flows/generate-mission-statement.ts';