import { config } from 'dotenv';
config();

import '@/ai/flows/generate-spending-summary.ts';
import '@/ai/flows/categorize-transaction.ts';