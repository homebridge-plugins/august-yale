import { afterEach, describe, expect, it, vi } from 'vitest'

import authorize from './authorize'

describe('authorize method', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('should be a function', () => {
    expect(typeof authorize).toBe('function')
  })

  it.each([
    ['email', 'someone@example.com', 's*****@example.com'],
    ['phone', '+441234567890', '*****90'],
  ])('sends the full %s to August, and hides most of it in the log', async (idType, augustId, shown) => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    const post = vi.fn().mockResolvedValue({})

    await expect(authorize.call({
      config: { idType, augustId },
      post,
    })).resolves.toBe(true)

    expect(post).toHaveBeenCalledWith(`/validation/${idType}`, { value: augustId })
    expect(log.mock.calls).toEqual([
      [`Check ${shown} for your validation code`],
    ])
  })
})
