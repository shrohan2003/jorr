import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { App } from '../App'
import { bag, wishlist } from '../lib/bag'

const open = (path: string) => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>)

beforeEach(() => {
  bag.set([])
  wishlist.set([])
})

describe('store', () => {
  it('adds the chosen weight to the bag and shows the load', async () => {
    const user = userEvent.setup()
    open('/products/pathor-hex-dumbbells')
    await user.click(screen.getByRole('button', { name: '15 kg' }))
    await user.click(screen.getByRole('button', { name: 'Add to bag' }))
    expect(bag.get()).toEqual([{ slug: 'pathor-hex-dumbbells', variant: '15-kg', qty: 1 }])
    expect(screen.getByRole('link', { name: 'Bag, 1 item, 30 kg' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: '20 kg, sold out' }))
    expect(screen.getByRole('button', { name: 'Sold out' })).toBeDisabled()
  })

  it('filters by muscle', async () => {
    const user = userEvent.setup()
    open('/shop')
    const filters = within(screen.getByRole('form', { name: 'Filters' }))
    await user.click(filters.getByRole('button', { name: 'Boxing' }))
    await user.click(filters.getByRole('button', { name: 'Legs' }))
    expect(screen.getByRole('heading', { name: '2 things' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Lathi' })).toBeInTheDocument()
  })

  it('keeps a running total while planning, then fills the bag', async () => {
    const user = userEvent.setup()
    open('/build')
    await user.click(screen.getByRole('button', { name: 'Mobility' }))
    const total = within(screen.getByRole('region', { name: 'Running total' }))
    expect(total.getByText('৳4,050')).toBeInTheDocument()
    await user.click(screen.getByRole('checkbox', { name: /Kolshi/ }))
    expect(total.getByText('৳5,150')).toBeInTheDocument()
    await user.click(total.getByRole('button', { name: 'Add all to bag' }))
    expect(bag.get()).toHaveLength(5)
  })

  it('keeps both of two quick changes', () => {
    open('/build')
    act(() => {
      screen.getByRole('button', { name: 'Boxing' }).click()
      fireEvent.change(screen.getByRole('slider', { name: 'Width' }), { target: { value: '15' } })
    })
    expect(screen.getByRole('slider', { name: 'Width' })).toHaveValue('15')
    expect(screen.getByRole('button', { name: 'Boxing' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('keeps the focus on a filter after arriving through the menu', async () => {
    const user = userEvent.setup()
    open('/about')
    await user.click(screen.getAllByRole('link', { name: 'Equipment' })[0]!)
    const box = screen.getByRole('checkbox', { name: 'In stock' })
    await user.click(box)
    expect(box).toHaveFocus()
  })

  it('shows the template message instead of placing an order', async () => {
    const user = userEvent.setup()
    const request = vi.spyOn(globalThis, 'fetch')
    bag.set([{ slug: 'chaka-flip-tyre', variant: '90-kg', qty: 1 }])
    open('/checkout')

    await user.click(screen.getByRole('button', { name: 'Confirm order' }))
    expect(screen.getByLabelText('Full name')).toHaveFocus()
    expect(screen.queryByText(/This is just a template/)).not.toBeInTheDocument()

    await user.type(screen.getByLabelText('Full name'), 'Test Person')
    await user.type(screen.getByLabelText('Mobile number'), '+8801712345678')
    await user.type(screen.getByLabelText('Address and floor'), 'House 1, floor 4')
    await user.type(screen.getByLabelText('City or district'), 'Khulna')
    await user.click(screen.getByRole('button', { name: 'Confirm order' }))

    expect(screen.getByRole('heading', { name: 'This is just a template. You can have one made for your company.' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Get a store like this' })).toHaveAttribute('href', 'https://shanjidul-rohan.netlify.app/#contact')
    expect(request).not.toHaveBeenCalled()
    expect(JSON.stringify(localStorage)).not.toContain('Test Person')
    expect(bag.get()).toHaveLength(1)
  })

  it('starts at night and remembers day mode', async () => {
    const user = userEvent.setup()
    open('/')
    await user.click(screen.getByRole('button', { name: 'Switch to day mode' }))
    expect(document.documentElement.dataset.mode).toBe('day')
    expect(localStorage.getItem('jorr-mode')).toBe('day')
    await user.click(screen.getByRole('button', { name: 'Switch to night mode' }))
    expect(document.documentElement.dataset.mode).toBe('night')
  })
})
