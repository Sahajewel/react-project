import {
  Laptop,
  Phone,
  ShoppingBag,
  Watch,
  type LucideIcon,
} from "lucide-react";
import { useReducer } from "react";
import { motion } from "motion/react";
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
      return state.map((item) =>
        item.id === action.payload
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      );
    }
    case "REMOVE": {
      return state.filter((item) => item.id !== action.payload);
    }
    default:
      return state;
  }
};
export default function ShoppingCart1() {
  const [cart, dispatch] = useReducer(reducers, []);

  const totalQuanties = cart.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = cart.reduce((total, item) => total + item.price, 0);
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
      </div>
    </div>
  );
}
