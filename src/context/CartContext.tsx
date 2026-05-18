import React, { useEffect, createContext, useContext, useReducer } from 'react';
export interface CartItem {
  id: string | number;
  name: string;
  price: number; // Numeric price in KSh
  image: string;
  quantity: number;
  variant?: string;
}
interface CartState {
  items: CartItem[];
}
type CartAction =
{
  type: 'ADD_ITEM';
  payload: CartItem;
} |
{
  type: 'REMOVE_ITEM';
  payload: string | number;
} |
{
  type: 'UPDATE_QTY';
  payload: {
    id: string | number;
    quantity: number;
  };
} |
{
  type: 'CLEAR_CART';
};
const initialState: CartState = {
  items: []
};
function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM':{
        const existingItemIndex = state.items.findIndex(
          (item) =>
          item.id === action.payload.id &&
          item.variant === action.payload.variant
        );
        if (existingItemIndex > -1) {
          const newItems = [...state.items];
          newItems[existingItemIndex].quantity += action.payload.quantity;
          return {
            ...state,
            items: newItems
          };
        }
        return {
          ...state,
          items: [...state.items, action.payload]
        };
      }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload)
      };
    case 'UPDATE_QTY':
      return {
        ...state,
        items: state.items.map((item) =>
        item.id === action.payload.id ?
        {
          ...item,
          quantity: action.payload.quantity
        } :
        item
        )
      };
    case 'CLEAR_CART':
      return initialState;
    default:
      return state;
  }
}
interface CartContextType {
  items: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string | number) => void;
  updateQty: (id: string | number, qty: number) => void;
  clearCart: () => void;
  subtotal: number;
  itemCount: number;
}
const CartContext = createContext<CartContextType | undefined>(undefined);
export function CartProvider({ children }: {children: React.ReactNode;}) {
  const [state, dispatch] = useReducer(cartReducer, initialState, (initial) => {
    try {
      const localData = localStorage.getItem('fw_cart');
      return localData ? JSON.parse(localData) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    localStorage.setItem('fw_cart', JSON.stringify(state));
  }, [state]);
  const addToCart = (item: CartItem) =>
  dispatch({
    type: 'ADD_ITEM',
    payload: item
  });
  const removeFromCart = (id: string | number) =>
  dispatch({
    type: 'REMOVE_ITEM',
    payload: id
  });
  const updateQty = (id: string | number, quantity: number) => {
    if (quantity < 1) {
      removeFromCart(id);
    } else {
      dispatch({
        type: 'UPDATE_QTY',
        payload: {
          id,
          quantity
        }
      });
    }
  };
  const clearCart = () =>
  dispatch({
    type: 'CLEAR_CART'
  });
  const subtotal = state.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0);
  return (
    <CartContext.Provider
      value={{
        items: state.items,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        subtotal,
        itemCount
      }}>
      
      {children}
    </CartContext.Provider>);

}
export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}