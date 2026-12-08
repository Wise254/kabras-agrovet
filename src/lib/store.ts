import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type CartItem = {
  id: string
  name: string
  price: number
  quantity: number
  imageUrl?: string
}

type CartStore = {
  items: CartItem[]
  addItem: (item: Omit<CartItem, 'quantity'>) => void
  removeItem: (id: string) => void
  clearCart: () => void
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],
      addItem: (item: Omit<CartItem, 'quantity'>) => set((state: CartStore) => {
        const existing = state.items.find((i: CartItem) => i.id === item.id)
        if (existing) {
          return {
            items: state.items.map((i: CartItem) =>
              i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
            ),
          }
        }
        return { items: [...state.items, { ...item, quantity: 1 }] }
      }),
      removeItem: (id: string) => set((state: CartStore) => ({
        items: state.items.filter((i: CartItem) => i.id !== id)
      })),
      clearCart: () => set({ items: [] }),
    }),
    { name: 'kabras-cart-storage' }
  )
)