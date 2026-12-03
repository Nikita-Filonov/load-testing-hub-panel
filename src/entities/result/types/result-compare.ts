import { BaseCompare } from '@/entities/comparison/types/compares';

export type ResultCompare = Pick<BaseCompare, 'compare' | 'highlight' | 'explanation'>;
