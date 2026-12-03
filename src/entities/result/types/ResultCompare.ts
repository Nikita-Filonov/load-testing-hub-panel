import { BaseCompare } from '@/entities/comparison/types/Compares';

export type ResultCompare = Pick<BaseCompare, 'compare' | 'highlight' | 'explanation'>;
