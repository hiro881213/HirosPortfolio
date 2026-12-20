import { getWorkLabels } from './workLabels';

test('reads the labels of a work by its number', () => {
    expect(getWorkLabels(1)).toEqual({
        title: 'Illusion In The Forest',
        message: '彩度を上げ、残像を加えることで神秘感を表現',
        tool: 'PhotoShop',
    });
});

test('returns empty labels for an unknown work', () => {
    expect(getWorkLabels(999)).toEqual({ title: '', message: '', tool: '' });
});
