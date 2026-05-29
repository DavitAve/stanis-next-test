"use html";
"use client";

import { useAppSelector, useAppDispatch } from "../store";
import { updateQuantity, removeItem, addTileToCart } from "../store/cartSlice";

const DEFAULT_AVAILABLE_TILES = [
  {
    id: "1",
    name: "Ocean Wave",
    collection: "Ocean Wave",
    image: "bg-gradient-to-br from-[#2E5B88] to-[#1A365D]",
    unitPrice: 28.0,
  },
  {
    id: "2",
    name: "Forest Fern",
    collection: "Forest Fern",
    image: "bg-gradient-to-br from-[#3D6A5D] to-[#1E352F]",
    unitPrice: 30.0,
  },
  {
    id: "3",
    name: "Terracotta Dot",
    collection: "Terracotta Dot",
    image: "bg-gradient-to-br from-[#B35433] to-[#6E2E17]",
    unitPrice: 26.0,
  },
  {
    id: "4",
    name: "Yellow Star",
    collection: "Yellow Star",
    image: "bg-gradient-to-br from-[#DCA134] to-[#805B12]",
    unitPrice: 29.0,
  },
];

export default function CartSection() {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.cart.items);

  const subtotal = items.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0,
  );
  const shipping = subtotal > 500 || subtotal === 0 ? 0 : 25;
  const grandTotal = subtotal + shipping;

  const isAllTilesAdded = DEFAULT_AVAILABLE_TILES.every((defaultTile) => {
    const currentItem = items.find((item) => item.id === defaultTile.id);
    return currentItem && currentItem.quantity >= 1;
  });

  const handleQuantityChange = (id: string, value: string) => {
    const parsed = parseInt(value, 10);
    dispatch(updateQuantity({ id, quantity: isNaN(parsed) ? 0 : parsed }));
  };

  const handleIncrement = (id: string, currentQty: number) => {
    dispatch(updateQuantity({ id, quantity: currentQty + 1 }));
  };

  const handleDecrement = (id: string, currentQty: number) => {
    if (currentQty > 0) {
      dispatch(updateQuantity({ id, quantity: currentQty - 1 }));
    }
  };

  const handleAddNewTile = () => {
    if (isAllTilesAdded) return;

    const missingTile = DEFAULT_AVAILABLE_TILES.find(
      (defaultTile) => !items.some((item) => item.id === defaultTile.id),
    );

    if (missingTile) {
      dispatch(addTileToCart(missingTile));
    } else {
      const zeroQtyTile = items.find((item) => item.quantity === 0);
      if (zeroQtyTile) {
        dispatch(updateQuantity({ id: zeroQtyTile.id, quantity: 1 }));
      }
    }
  };

  return (
    <section className="bg-clay border-3 border-graphite p-4 rounded-sm flex flex-col justify-between h-full md:min-h-125">
      <div>
        <h2 className="text-sm font-bold uppercase tracking-wider border-b-3 border-graphite pb-2 mb-4">
          Shopping Cart & Design Tool
        </h2>

        {items.length === 0 ? (
          <div className="text-xs text-center py-12 text-gray-600 border border-dashed border-graphite/40 uppercase font-bold">
            Your cart is empty
          </div>
        ) : (
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-left text-xs uppercase font-bold border-collapse">
              <thead>
                <tr className="border-b-3 border-graphite text-[10px] tracking-wider text-graphite/80">
                  <th className="pb-2 font-bold">Tile Collection</th>
                  <th className="pb-2 font-bold text-center">Item</th>
                  <th className="pb-2 font-bold text-center">
                    Quantity (sq. ft.)
                  </th>
                  <th className="pb-2 font-bold text-center">Unit Price</th>
                  <th className="pb-2 font-bold text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-graphite/20">
                {items.map((item) => (
                  <tr key={item.id} className="align-middle">
                    <td className="py-3 pr-2 text-[11px] font-black tracking-tight">
                      {item.collection}
                    </td>

                    <td className="py-3 text-center">
                      <div
                        className={`w-7 h-7 mx-auto border border-graphite rounded-sm shadow-sm ${item.image}`}
                      />
                    </td>

                    <td className="py-3 text-center">
                      <div className="flex justify-center items-center px-0.5 select-none">
                        <span className="text-graphite/60 font-bold">[</span>

                        <button
                          type="button"
                          onClick={() =>
                            handleDecrement(item.id, item.quantity)
                          }
                          className="cursor-pointer text-graphite hover:text-terracotta font-black text-sm px-1 transition-colors focus:outline-none"
                        >
                          -
                        </button>

                        <input
                          type="number"
                          min="0"
                          value={item.quantity === 0 ? "" : item.quantity}
                          onChange={(e) =>
                            handleQuantityChange(item.id, e.target.value)
                          }
                          className="w-10 bg-transparent text-center focus:outline-none font-bold text-graphite [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        />

                        <button
                          type="button"
                          onClick={() =>
                            handleIncrement(item.id, item.quantity)
                          }
                          className="cursor-pointer text-graphite hover:text-sage font-black text-sm px-1 transition-colors focus:outline-none"
                        >
                          +
                        </button>

                        <span className="text-graphite/60 font-bold">]</span>
                      </div>
                    </td>

                    <td className="py-3 text-center text-graphite/80 px-0.5">
                      [{`$${item.unitPrice.toFixed(2)}`}]
                    </td>

                    <td className="py-3 text-center">
                      <button
                        type="button"
                        onClick={() => dispatch(removeItem(item.id))}
                        className="text-terracotta cursor-pointer hover:text-terracotta/80 font-black text-[10px] tracking-widest border border-terracotta px-1.5 py-0.5 rounded-sm transition-colors uppercase"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-4 flex justify-start">
          <button
            type="button"
            disabled={isAllTilesAdded}
            onClick={handleAddNewTile}
            style={{ WebkitTapHighlightColor: "transparent" }}
            className={`transition-all flex items-center gap-1.5 rounded-sm text-[10px] font-black uppercase tracking-wider box-border px-3 py-1.5 border-3
              ${
                isAllTilesAdded
                  ? "bg-sand/50 border-graphite/40 text-graphite/40 cursor-not-allowed shadow-none opacity-60 translate-x-0.5 translate-y-0.5"
                  : "bg-sand border-graphite text-graphite cursor-pointer hover:bg-white shadow-[2px_2px_0px_#2C3539] active:translate-y-0.5 active:shadow-none"
              }
            `}
          >
            <span
              className={`text-xs font-black leading-none select-none 
                ${isAllTilesAdded ? "text-graphite/30" : "text-terracotta"}`}
            >
              +
            </span>
            Add New Tile To Cart
          </button>
        </div>
      </div>

      <div className="border-t-3 border-graphite pt-4 mt-6 space-y-2 text-xs font-bold uppercase tracking-wider">
        <div className="flex justify-between items-center">
          <span>Subtotal:</span>
          <span>[{`$${subtotal.toFixed(2)}`}]</span>
        </div>
        <div className="flex justify-between items-center">
          <span>Shipping:</span>
          <span>
            {shipping === 0 ? "[ FREE ]" : `[$${shipping.toFixed(2)}]`}
          </span>
        </div>
        <div className="flex justify-between items-center text-sm pt-2 border-t-2 border-dashed border-graphite/30 font-black">
          <span>Grand Total:</span>
          <span className="text-denim">[{`$${grandTotal.toFixed(2)}`}]</span>
        </div>
      </div>
    </section>
  );
}
