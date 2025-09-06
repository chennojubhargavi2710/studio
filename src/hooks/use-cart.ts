"use client";

import type { CartItem, Product } from '@/lib/types';
import * as React from 'react';

type CartState = {
  items: CartItem[];
};

const actionTypes = {
  ADD_ITEM: 'ADD_ITEM',
  REMOVE_ITEM: 'REMOVE_ITEM',
  UPDATE_QUANTITY: 'UPDATE_QUANTITY',
  CLEAR_CART: 'CLEAR_CART',
  HYDRATE_STATE: 'HYDRATE_STATE',
} as const;

type ActionType = typeof actionTypes;

type Action =
  | { type: ActionType['ADD_ITEM']; payload: Product }
  | { type: ActionType['REMOVE_ITEM']; payload: { productId: string } }
  | {
      type: ActionType['UPDATE_QUANTITY'];
      payload: { productId: string; quantity: number };
    }
  | { type: ActionType['CLEAR_CART'] }
  | { type: ActionType['HYDRATE_STATE']; payload: CartState };

const CART_STORAGE_KEY = 'petpal-cart';

const reducer = (state: CartState, action: Action): CartState => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingItem = state.items.find(
        (item) => item.product.id === action.payload.id
      );
      if (existingItem) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.product.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return {
        ...state,
        items: [...state.items, { product: action.payload, quantity: 1 }],
      };
    }
    case 'REMOVE_ITEM': {
      return {
        ...state,
        items: state.items.filter(
          (item) => item.product.id !== action.payload.productId
        ),
      };
    }
    case 'UPDATE_QUANTITY': {
      if (action.payload.quantity <= 0) {
        return {
          ...state,
          items: state.items.filter(
            (item) => item.product.id !== action.payload.productId
          ),
        };
      }
      return {
        ...state,
        items: state.items.map((item) =>
          item.product.id === action.payload.productId
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
      };
    }
    case 'CLEAR_CART': {
      return { items: [] };
    }
    case 'HYDRATE_STATE': {
      return action.payload;
    }
    default:
      return state;
  }
};

const listeners: Array<(state: CartState) => void> = [];
let memoryState: CartState = { items: [] };

function dispatch(action: Action) {
  memoryState = reducer(memoryState, action);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(memoryState));
    } catch (e) {
      console.warn('Could not save cart to localStorage', e);
    }
  }
  listeners.forEach((listener) => {
    listener(memoryState);
  });
}

const addToCart = (product: Product) => {
  dispatch({ type: 'ADD_ITEM', payload: product });
};

const removeFromCart = (productId: string) => {
  dispatch({ type: 'REMOVE_ITEM', payload: { productId } });
};

const updateQuantity = (productId: string, quantity: number) => {
  dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, quantity } });
};

const clearCart = () => {
  dispatch({ type: 'CLEAR_CART' });
};


export function useCart() {
  const [state, setState] = React.useState<CartState>(memoryState);
  
  React.useEffect(() => {
    // Hydrate state from localStorage on initial client-side render
    if (typeof window !== 'undefined') {
        try {
            const storedState = window.localStorage.getItem(CART_STORAGE_KEY);
            if (storedState) {
                dispatch({ type: 'HYDRATE_STATE', payload: JSON.parse(storedState) });
            }
        } catch (e) {
            console.warn('Could not load cart from localStorage', e);
        }
    }

    const listener = (newState: CartState) => {
      setState(newState);
    };
    listeners.push(listener);
    // Set initial state
    listener(memoryState);

    return () => {
      const index = listeners.indexOf(listener);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    };
  }, []);

  const cartCount = state.items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = state.items.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  return {
    ...state,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartCount,
    subtotal,
  };
}
