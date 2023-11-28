import { expect, test } from "vitest";

test('image snapshot', () => {
    expect(readFileSync('http://localhost:4040/img/1.jpg'))
      .toMatchImageSnapshot()
})
