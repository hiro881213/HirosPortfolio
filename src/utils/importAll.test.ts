import { byNumberInName } from './importAll';

test('sorts page files by the number in their name', () => {
    const files = ['./page10.jpg', './page2.jpg', './page1.jpg'];
    expect(files.sort(byNumberInName)).toEqual(['./page1.jpg', './page2.jpg', './page10.jpg']);
});
