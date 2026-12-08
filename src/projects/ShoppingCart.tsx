import { useReducer } from "react";
import { AnimatePresence, motion } from "motion/react";

// 1. Product Type
type Product = {
  id: number;
  name: string;
  price: number;
  emoji: string;
};

// 2. Cart Item Type
type CartItem = Product & {
  quantity: number;
};

// 3. Action Types
type CartAction =
  | { type: "ADD_TO_CART"; payload: Product }
  | { type: "INCREASE"; payload: number }
  | { type: "DECREASE"; payload: number }
  | { type: "REMOVE"; payload: number };

// 4. Products
const products: Product[] = [
  { id: 1, name: "iPhone 16", price: 120000, emoji: "📱" },
  { id: 2, name: "MacBook Air", price: 150000, emoji: "💻" },
  { id: 3, name: "AirPods Pro", price: 35000, emoji: "🎧" },
  { id: 4, name: "Apple Watch", price: 45000, emoji: "⌚" },
];

// 5. Reducer Function
function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existingItem = state.find((item) => item.id === action.payload.id);

      if (existingItem) {
        return state.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...state, { ...action.payload, quantity: 1 }];
    }

    case "INCREASE":
      return state.map((item) =>
        item.id === action.payload
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );

    case "DECREASE":
      return state
        .map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        )
        .filter((item) => item.quantity > 0);

    case "REMOVE":
      return state.filter((item) => item.id !== action.payload);

    default:
      return state;
  }
}

// 6. Main Component
export default function ShoppingCart() {
  const [cart, dispatch] = useReducer(cartReducer, []);

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-10 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-slate-800">My Store</h1>

          <motion.div
            key={totalItems}
            initial={{ scale: 0.7 }}
            animate={{ scale: 1 }}
            className="rounded-full bg-blue-600 px-5 py-3 text-white"
          >
            🛒 Cart: {totalItems}
          </motion.div>
        </div>

        {/* Products */}
        <h2 className="mb-5 text-2xl font-bold">Products</h2>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="rounded-2xl bg-white p-6 shadow-md"
            >
              <div className="mb-5 text-center text-6xl">{product.emoji}</div>

              <h3 className="text-lg font-bold">{product.name}</h3>

              <p className="my-3 text-slate-600">
                ¥{product.price.toLocaleString("ja-JP")}
              </p>

              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() =>
                  dispatch({
                    type: "ADD_TO_CART",
                    payload: product,
                  })
                }
                className="w-full rounded-lg bg-blue-600 py-2 text-white hover:bg-blue-700"
              >
                Add to Cart
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Shopping Cart */}
        <div className="mt-12 rounded-2xl bg-white p-6 shadow-md">
          <h2 className="mb-6 text-2xl font-bold">Shopping Cart</h2>

          <AnimatePresence mode="popLayout">
            {cart.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                transition={{ duration: 0.25 }}
                className="mb-4 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-slate-50 p-4"
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{item.emoji}</span>

                  <div>
                    <h3 className="font-bold">{item.name}</h3>
                    <p className="text-sm text-slate-500">
                      ¥{item.price.toLocaleString("ja-JP")}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() =>
                      dispatch({
                        type: "DECREASE",
                        payload: item.id,
                      })
                    }
                    className="rounded bg-slate-200 px-3 py-1"
                  >
                    -
                  </button>

                  <motion.span
                    key={item.quantity}
                    initial={{ scale: 1.4 }}
                    animate={{ scale: 1 }}
                    className="font-bold"
                  >
                    {item.quantity}
                  </motion.span>

                  <button
                    onClick={() =>
                      dispatch({
                        type: "INCREASE",
                        payload: item.id,
                      })
                    }
                    className="rounded bg-slate-200 px-3 py-1"
                  >
                    +
                  </button>

                  <button
                    onClick={() =>
                      dispatch({
                        type: "REMOVE",
                        payload: item.id,
                      })
                    }
                    className="ml-2 text-red-500"
                  >
                    Remove
                  </button>
                </div>

                <p className="w-full text-right font-bold">
                  ¥{(item.price * item.quantity).toLocaleString("ja-JP")}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Empty Cart */}
          {cart.length === 0 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-8 text-center text-slate-400"
            >
              Your cart is empty 🛒
            </motion.p>
          )}

          {/* Total */}
          <div className="mt-6 border-t pt-5 text-right">
            <p className="text-lg font-bold">Total Items: {totalItems}</p>

            <p className="mt-2 text-2xl font-bold text-blue-600">
              Total: ¥{totalPrice.toLocaleString("ja-JP")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
