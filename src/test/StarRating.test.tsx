import { render, screen, fireEvent, act } from '@testing-library/react'
import { vi, describe, it, expect, beforeEach, afterEach } from 'vitest'
import { StarRating } from '../components/StarRating'

const flushPromises = () => new Promise<void>(r => queueMicrotask(r))

describe('StarRating', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('{}', { status: 200 })))
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  // ── rendering ──────────────────────────────────────────────────────────────

  it('renders 5 star buttons', () => {
    render(<StarRating id="1" />)
    expect(screen.getAllByRole('button')).toHaveLength(5)
  })

  it('shows "Tap to rate" when no initial rating', () => {
    render(<StarRating id="1" />)
    expect(screen.getByText('Tap to rate')).toBeInTheDocument()
  })

  it('shows label for initial rating', () => {
    render(<StarRating id="1" initialRating={4} />)
    expect(screen.getByText('Good')).toBeInTheDocument()
  })

  // ── click changes rating ───────────────────────────────────────────────────

  it('updates label immediately on click', () => {
    render(<StarRating id="1" />)
    fireEvent.click(screen.getByLabelText('Rate 3 out of 5'))
    expect(screen.getByText('Okay')).toBeInTheDocument()
  })

  it('updates label when clicking a different star', () => {
    render(<StarRating id="1" initialRating={2} />)
    fireEvent.click(screen.getByLabelText('Rate 5 out of 5'))
    expect(screen.getByText('Excellent')).toBeInTheDocument()
  })

  it('calls onSave with the clicked rating after debounce', async () => {
    const onSave = vi.fn()
    render(<StarRating id="1" onSave={onSave} />)
    fireEvent.click(screen.getByLabelText('Rate 4 out of 5'))

    expect(onSave).not.toHaveBeenCalled()

    await vi.runAllTimersAsync()

    expect(onSave).toHaveBeenCalledOnce()
    expect(onSave).toHaveBeenCalledWith(4)
  })

  // ── debounce ───────────────────────────────────────────────────────────────

  it('does not call fetch before 500ms', () => {
    render(<StarRating id="1" />)
    fireEvent.click(screen.getByLabelText('Rate 3 out of 5'))

    vi.advanceTimersByTime(499)
    expect(fetch).not.toHaveBeenCalled()
  })

  it('calls PUT /api/ratings/:id with correct body after 500ms', async () => {
    render(<StarRating id="42" />)
    fireEvent.click(screen.getByLabelText('Rate 5 out of 5'))

    await vi.runAllTimersAsync()

    expect(fetch).toHaveBeenCalledOnce()
    expect(fetch).toHaveBeenCalledWith('/api/ratings/42', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rating: 5 }),
    })
  })

  it('debounces rapid clicks — only fires fetch once with last value', async () => {
    render(<StarRating id="1" />)
    fireEvent.click(screen.getByLabelText('Rate 1 out of 5'))
    fireEvent.click(screen.getByLabelText('Rate 2 out of 5'))
    fireEvent.click(screen.getByLabelText('Rate 5 out of 5'))

    await vi.runAllTimersAsync()

    expect(fetch).toHaveBeenCalledOnce()
    const body = JSON.parse((fetch as ReturnType<typeof vi.fn>).mock.calls[0][1].body)
    expect(body.rating).toBe(5)
  })

  // ── loading state ──────────────────────────────────────────────────────────

  it('shows "Saving…" and disables buttons while loading', async () => {
    let resolveFetch!: () => void
    const fetchPromise = new Promise<Response>(r => { resolveFetch = () => r(new Response('{}')) })
    vi.stubGlobal('fetch', vi.fn().mockReturnValue(fetchPromise))

    render(<StarRating id="1" />)
    fireEvent.click(screen.getByLabelText('Rate 3 out of 5'))

    // advance past debounce, then flush microtasks so setLoading(true) runs
    await act(async () => {
      vi.advanceTimersByTime(500)
      await flushPromises()
    })

    expect(screen.getByText('Saving…')).toBeInTheDocument()
    screen.getAllByRole('button').forEach(btn => expect(btn).toBeDisabled())

    // resolve fetch → setLoading(false)
    await act(async () => {
      resolveFetch()
      await flushPromises()
    })
    expect(screen.queryByText('Saving…')).not.toBeInTheDocument()
  })

  it('ignores clicks while loading', async () => {
    let resolveFetch!: () => void
    const fetchPromise = new Promise<Response>(r => { resolveFetch = () => r(new Response('{}')) })
    vi.stubGlobal('fetch', vi.fn().mockReturnValue(fetchPromise))

    render(<StarRating id="1" />)
    fireEvent.click(screen.getByLabelText('Rate 3 out of 5'))

    await act(async () => {
      vi.advanceTimersByTime(500)
      await flushPromises()
    })

    expect(screen.getByText('Saving…')).toBeInTheDocument()

    // button is disabled — click should not trigger another fetch
    fireEvent.click(screen.getByLabelText('Rate 1 out of 5'))
    expect(fetch).toHaveBeenCalledOnce()

    await act(async () => {
      resolveFetch()
      await flushPromises()
    })
    expect(screen.queryByText('Saving…')).not.toBeInTheDocument()
  })
})
