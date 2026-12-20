import { describe, expect, it } from 'vitest'
import router from '../index'

describe('router', () => {
  it('resolves the root path to the home route', () => {
    const resolved = router.resolve('/')

    expect(resolved.name).toBe('home')
    expect(resolved.matched).toHaveLength(1)
  })
})
