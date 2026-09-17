"use client";

import Image from "next/image";
import { ShoppingCart, Heart, Tag, Zap, CheckCircle } from "lucide-react";
import {
  addToWishlist,
  removeFromWishlist,
  subscribeWishlist,
} from "@/customerService/wishlistService";
import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { toast } from "react-toastify";

export default function ProductCard({ product }) {
  if (!product) return null;
  const router = useRouter();
  let displayImage = product?.mainImage || "/placeholder.png";
  if (product?.name) {
    const nameStr = product.name.toLowerCase();
    if (nameStr.includes("plain")) {
      displayImage = "/makhana-product-image/plain classic makhana 1st image.webp";
    } else if (nameStr.includes("modern")) {
      displayImage = "/makhana-product-image/Modern Spicy Makhana 1st image.png";
    } else if (nameStr.includes("sweet")) {
      displayImage = "/makhana-product-image/Sweet Makhana 1st image.webp";
    } else if (nameStr.includes("fusion")) {
      displayImage = "/makhana-product-image/Fusion Spicy makhana 1st image.webp";
    }
  }

  const [wish, setWish] = useState(false);
  const [quantity, setQuantity] = useState(1);
  
  const weightVariants = useMemo(() => {
    return product?.variants && product.variants.length > 0 
      ? product.variants 
      : [
          { label: "250gm", price: Number(product?.price) || 0 },
          { label: "500gm", price: (Number(product?.price) || 0) * 1.9 },
          { label: "1kg", price: (Number(product?.price) || 0) * 3.6 },
          { label: "100kg", price: (Number(product?.price) || 0) * 320 },
        ];
  }, [product?.variants, product?.price]);

  const [selectedWeight, setSelectedWeight] = useState(() => weightVariants[0]);

  useEffect(() => {
    setSelectedWeight(weightVariants[0]);
  }, [weightVariants]);

  const isOutOfStock =
    !product?.inStock ||
    (Array.isArray(product?.variants) &&
      product.variants.every((v) => Number(v.stock) <= 0));

  const basePrice = Number(selectedWeight?.price || 0);

  const tiers = useMemo(() => {
    const rawTiers = Array.isArray(product?.tieredDiscounts)
      ? product.tieredDiscounts
      : Array.isArray(product?.buyMoreSaveMore)
      ? product.buyMoreSaveMore
      : [];
    return [...rawTiers].sort((a, b) => Number(a?.qty || 0) - Number(b?.qty || 0));
  }, [product?.tieredDiscounts, product?.buyMoreSaveMore]);
    
  const activeTier = useMemo(() => {
    return tiers
      .filter((t) => t && quantity >= Number(t.qty || 0))
      .sort((a, b) => Number(b.qty || 0) - Number(a.qty || 0))[0];
  }, [tiers, quantity]);

  const tierDiscountPercent = activeTier ? Number(activeTier.discount || 0) : 0;
  const priceAfterTier = Math.round(basePrice - (basePrice * tierDiscountPercent) / 100);
  const totalPayable = priceAfterTier * quantity;

  const validDiscounts = useMemo(() => {
    return tiers
      .filter((t) => t && t.discount != null)
      .map((t) => Number(t.discount));
  }, [tiers]);

  const isMaxDiscount =
    validDiscounts.length > 0 &&
    tierDiscountPercent === Math.max(...validDiscounts);
  
  const nextTier = useMemo(() => {
    return tiers.find((t) => t && Number(t.qty || 0) > quantity);
  }, [tiers, quantity]);

  useEffect(() => {
    const unsub = subscribeWishlist((items) => {
      const exists = items.some(
  (i) => String(i.id) === String(product.docId)
);
      setWish(!!exists);
    });
    return () => unsub && unsub();
  }, [product.docId]);

  const handleWishlist = async () => {
    try {
      if (wish) {
        await removeFromWishlist(product.docId);
        setWish(false);
        toast.info("Removed from wishlist");
      } else {
        await addToWishlist({
          id: product.docId,
          docId: product.docId,
          title: product.name,
          description: product.description,
          image: displayImage,
          mainImage: displayImage,
          variants: product.variants || [],
          tieredDiscounts: product.tieredDiscounts || product.buyMoreSaveMore || [],
          stock: product.inStock ?? true,
          rating: product.rating || 4,
          price: Number(product.price || 0),
        });
        setWish(true);
        toast.success("Added to wishlist!");
      }
    } catch (error) {
      console.error("Wishlist error:", error);
    }
  };

  const handleAction = async (type) => {
    try {
      const user = auth.currentUser;

      if (!user) {
        toast.error("Please login first");
        router.push("/login");
        return;
      }

      const item = {
        docId: product.docId,
        name: product.name,
        mainImage: displayImage,
        selectedWeight: selectedWeight?.label,
        price: Number(selectedWeight.price),
        qty: Number(quantity),
        tieredDiscounts: product?.tieredDiscounts || product?.buyMoreSaveMore || [],
      };

      if (type === "cart") {
        const cartRef = doc(db, "carts", user.uid);
        const cartSnap = await getDoc(cartRef);

        let existingItems = [];
        if (cartSnap.exists()) {
          existingItems = cartSnap.data().items || [];
        }

        const existingItemIndex = existingItems.findIndex(
          (cartItem) => cartItem.docId === item.docId && cartItem.selectedWeight === item.selectedWeight
        );

        let updatedItems;
        if (existingItemIndex > -1) {
          updatedItems = [...existingItems];
          updatedItems[existingItemIndex].qty += item.qty;
        } else {
          updatedItems = [...existingItems, item];
        }

        await setDoc(cartRef, { items: updatedItems }, { merge: true });
        toast.success("Item added to cart successfully!");
      }

      if (type === "buyNow") {
        const checkoutPayload = {
          items: [item],
          checkoutSource: "buyNow"
        };

        sessionStorage.setItem("directCheckoutItem", JSON.stringify(checkoutPayload));
        toast.success("Redirecting to checkout...");
        window.location.href = "/customer/cart";
      }
    } catch (error) {
      console.error("Action Error:", error);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 flex flex-col w-full max-w-[340px] mx-auto h-full">

      <div className="relative aspect-[4/3] w-full overflow-hidden shrink-0 bg-stone-50">
        <Image
          src={displayImage}
          alt={product?.name}
          fill
          className="object-contain p-6"
          priority
        />
        
        <button 
          onClick={handleWishlist}
          className="absolute top-4 right-4 cursor-pointer bg-white/90 backdrop-blur-md p-2 rounded-full shadow-sm hover:scale-110 transition-transform duration-300 z-10"
        >
          <Heart size={18} className={wish ? "text-red-500 fill-red-500" : "text-gray-400 hover:text-red-400"} />
        </button>

        {isOutOfStock && (
          <div className="absolute top-4 left-4 bg-red-500/90 backdrop-blur-md text-white text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest shadow-sm z-10">
            Out of Stock
          </div>
        )}
      </div>

      <div className="p-5 flex flex-col flex-grow bg-white relative z-20 -mt-3 rounded-t-2xl">
        <h2 className="text-lg font-black text-gray-900 leading-tight mb-1 truncate">
          {product?.name || "Nirvana Nuts"}
        </h2>
        
        <div className="h-9 overflow-hidden mb-3">
            <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                {product?.description || "Premium roasted Nirvana Nuts. Nutrient-rich and perfect for a healthy crunch."}
            </p>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-3">
          {weightVariants.map((v) => (
            <button
              key={v.label}
              onClick={() => { setSelectedWeight(v); setQuantity(1); }}
              className={`px-3 py-1.5 rounded-xl text-[10px] font-bold transition-all duration-300 border ${
                selectedWeight?.label === v.label
                  ? "bg-gray-900 text-white border-gray-900 shadow-md shadow-gray-900/20"
                  : "bg-gray-50 text-gray-500 border-gray-200 hover:border-gray-400 hover:bg-gray-100"
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>

        <div className="flex justify-between items-center mb-3 bg-gradient-to-r from-orange-50 to-amber-50 px-4 py-2 rounded-2xl border border-orange-100/50">
          <div>
            <span className="block text-[9px] font-bold text-orange-600/70 uppercase tracking-wider mb-0.5">Rate</span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-black text-gray-900 tracking-tight">₹{priceAfterTier}</span>
              {tierDiscountPercent > 0 && <span className="text-[11px] font-medium text-gray-400 line-through">₹{basePrice}</span>}
            </div>
          </div>
          <div className="text-right border-l border-orange-200/50 pl-4">
            <span className="block text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Total</span>
            <p className="text-xl font-black text-emerald-600 tracking-tight">₹{totalPayable}</p>
          </div>
        </div>

       <div className="flex items-center mb-3 h-8">
          {isMaxDiscount ? (
            <div className="bg-emerald-50/80 border border-emerald-100/50 px-2.5 py-1.5 rounded-lg flex items-center gap-2 w-full animate-pulse">
              <CheckCircle size={12} className="text-emerald-600 shrink-0" />
              <p className="text-[9px] font-bold text-emerald-700 uppercase tracking-wider truncate">Exclusive discount active 🎉</p>
            </div>
          ) : (nextTier && (Number(nextTier.qty || 0) - quantity > 0)) ? (
            <div className="bg-amber-50/80 border border-amber-100/50 px-2.5 py-1.5 rounded-lg flex items-center gap-2 w-full transition-colors hover:bg-amber-100/50">
              <Tag size={12} className="text-amber-500 shrink-0" />
              <p className="text-[9px] font-bold text-amber-700 truncate">
                Add <span className="text-amber-900 font-black">{Number(nextTier.qty || 0) - quantity} more</span> to activate {nextTier.discount}% OFF
              </p>
            </div>
          ) : null}
        </div>

        <div className="mt-auto space-y-2">
          <div className="flex items-center justify-between bg-gray-50 rounded-2xl p-1 border border-gray-100">
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-8 flex items-center justify-center rounded-xl bg-white shadow-sm font-black text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors">-</button>
            <span className="text-xs font-black text-gray-800 tracking-wide w-16 text-center">{quantity} Pack</span>
            <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-8 flex items-center justify-center rounded-xl bg-white shadow-sm font-black text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors">+</button>
          </div>

         {isOutOfStock ? (
          <button
            disabled
            className="w-full py-3.5 rounded-2xl bg-gray-100 text-gray-400 font-bold text-xs uppercase tracking-widest cursor-not-allowed flex items-center justify-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-gray-400 animate-pulse" />
            Out Of Stock
          </button>
        ) : (
          <div className="flex items-center gap-2 w-full">
            <button
              onClick={() => handleAction("cart")}
              title="Add to Cart"
              className={`p-3.5 rounded-2xl border transition-all duration-300 relative overflow-hidden cursor-pointer active:scale-95 ${
                isMaxDiscount
                  ? "bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100"
                  : "bg-white border-gray-200 text-gray-700 hover:border-gray-900 hover:text-gray-900 shadow-sm hover:shadow"
              }`}
            >
              <ShoppingCart size={18} />
              {isMaxDiscount && (
                <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
              )}
            </button>

            <button
              onClick={() => handleAction("buyNow")}
              className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-gray-900 text-white font-black text-xs uppercase tracking-widest hover:bg-amber-600 transition-all duration-300 shadow-md shadow-gray-900/20 active:scale-[0.98] cursor-pointer"
            >
              <Zap size={14} className="fill-amber-400 text-amber-400" />
              <span>Buy Now</span>
            </button>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}