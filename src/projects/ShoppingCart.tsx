import {
  Laptop,
  Phone,
  ShoppingBag,
  Watch,
  type LucideIcon,
} from "lucide-react";
import { useReducer } from "react";
import { AnimatePresence, motion } from "motion/react";

type Products = {
  id: string;
  name: string;
  price: number;
  icon: LucideIcon;
};

type ItemsCategory = Products & {
  quantity: number;
};

type actionProducts =
  | { type: "ADD_TO_CART"; payload: Products }
  | { type: "INCREASE"; payload: string }
  | { type: "DECREASE"; payload: string }
  | { type: "REMOVE"; payload: string };

const products: Products[] = [
  { id: crypto.randomUUID(), name: "Iphone", price: 120000, icon: Phone },
  { id: crypto.randomUUID(), name: "Samsung", price: 100000, icon: Phone },
  { id: crypto.randomUUID(), name: "Apple Watch", price: 120000, icon: Watch },
  { id: crypto.randomUUID(), name: "Laptop", price: 80000, icon: Laptop },
];

const reducers = (
  state: ItemsCategory[],
  action: actionProducts,
): ItemsCategory[] => {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existingProducts = state.find(
        (item) => item.id === action.payload.id,
      );
      if (existingProducts) {
        return state.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...state, { ...action.payload, quantity: 1 }];
    }
    case "INCREASE": {
      return state.map((item) =>
        item.id === action.payload
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );
    }
    case "DECREASE": {
      return state
        .map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        )
        .filter((item) => item.quantity > 0);
    }
    case "REMOVE": {
      return state.filter((item) => item.id !== action.payload);
    }
    default:
      return state;
  }
};
export default function ShoppingCart() {
  const [cart, dispatch] = useReducer(reducers, []);

  const totalQuanties = cart.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  return (
    <div className="bg-slate-200 p-10">
      <div className="max-w-6xl  mx-auto">
        {/* header */}
        <div className="flex justify-between items-center p-3 mb-10">
          <h1 className="text-3xl font-bold">My Store</h1>
          <motion.div
            initial={{ scale: 0.7 }}
            animate={{ scale: 1 }}
            key={totalQuanties}
            className="rounded-full bg-blue-500 px-5 py-3 text-white"
          >
            <div className="flex gap-2">
              <ShoppingBag /> <span>cart:{totalQuanties}</span>
            </div>
          </motion.div>
        </div>
        {/* products */}
        <div>
          <h3 className="text-2xl font-bold mb-5">Products</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {products.map((product, index) => {
              const Icon = product.icon;
              return (
                <motion.div
                  key={product.id}
                  initial={{ y: 30 }}
                  animate={{ y: 0 }}
                  whileHover={{ y: -5 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white p-4 rounded-2xl shadow-md"
                >
                  <div>
                    <Icon className=" mx-auto w-16 h-16 text-red-300" mb-5 />
                  </div>
                  <h3 className="text-lg font-bold">{product.name}</h3>
                  <p className="my-3 text-slate-600">
                    ￥{product.price.toLocaleString("ja-jp")}
                  </p>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-blue-500 text-white rounded-lg px-3 py-2 hover:bg-blue-700"
                    onClick={() =>
                      dispatch({ type: "ADD_TO_CART", payload: product })
                    }
                  >
                    Add to cart
                  </motion.button>
                </motion.div>
              );
            })}
          </div>
        </div>
        {/* cart */}
        <AnimatePresence mode="popLayout">
          <div className="bg-slate-50 rounded-lg mt-10 p-6 shadow-md">
            <h1 className="text-2xl font-bold">Shopping Cart</h1>
            <div>
              {cart.map((single) => {
                const Icon = single.icon;
                return (
                  <motion.div
                    key={single.id}
                    layout
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25 }}
                    exit={{ opacity: 0, x: 30 }}
                    className="flex justify-between bg-slate-100 p-3 mt-3 rounded-2xl"
                  >
                    {/* products details */}
                    <div className="flex justify-center items-center gap-3 pt-3">
                      <div>
                        <Icon />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold">{single.name}</h3>
                        <p className="text-slate-400 text-sm">
                          ￥{single.price.toLocaleString("ja-jp")}
                        </p>
                      </div>
                    </div>
                    {/* button */}
                    <div>
                      <div className="gap-3 flex items-center">
                        <button
                          onClick={() =>
                            dispatch({ type: "DECREASE", payload: single.id })
                          }
                          className="bg-slate-200 rounded-lg px-3 py-2 cursor-pointer"
                        >
                          -
                        </button>
                        <motion.span
                          key={single.quantity}
                          initial={{ scale: 1.4 }}
                          animate={{ scale: 1 }}
                        >
                          {single.quantity}
                        </motion.span>
                        <button
                          onClick={() =>
                            dispatch({ type: "INCREASE", payload: single.id })
                          }
                          className="bg-slate-200 rounded-lg px-3 py-2 cursor-pointer"
                        >
                          +
                        </button>
                        <button
                          onClick={() =>
                            dispatch({ type: "REMOVE", payload: single.id })
                          }
                          className="bg-slate-200 rounded-lg px-3 py-2 cursor-pointer text-red-500"
                        >
                          Remove
                        </button>
                      </div>
                      <div>
                        <p className="text-right font-bold">
                          ￥
                          {(single.price * single.quantity).toLocaleString(
                            "ja-jp",
                          )}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
            {cart.length === 0 && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-8 text-center text-slate-400"
              >
                Your Cart is empty
              </motion.p>
            )}
            <div className="py-2">
              <hr />
            </div>
            <div>
              <p className="py-2 font-bold text-right">
                Total Items: {totalQuanties}
              </p>
            </div>
            <div className="text-right text-blue-500 font-bold text-lg">
              Total Price: ￥{totalPrice.toLocaleString("ja-jp")}
            </div>
          </div>
        </AnimatePresence>
      </div>
    </div>
  );
}
