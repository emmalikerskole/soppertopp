import { expect, it } from 'vitest'
import fungiCard from "";

it('fungiCard', () => {
  const result = fungiCard('')
  expect(result).toMatchSnapshot()
})


