import type { Lottery } from '../../types';

export const isLottery = (obj: any): obj is Lottery => {
    return (
        typeof obj === 'object' && obj !== null &&
        'id' in obj && typeof obj.id === 'string' &&
        'name' in obj && typeof obj.name === 'string' &&
        'prize' in obj && typeof obj.prize === 'string' &&
        'status' in obj && typeof obj.status === 'string' &&
        'type' in obj && typeof obj.type === 'string'
    );
}