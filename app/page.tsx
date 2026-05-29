import Header from "./components/Header";
import CartSection from "./components/CartSection";
import DesignToolSection from "./components/DesignToolSection";
import CheckoutSection from "./components/CheckoutSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-sand text-graphite flex flex-col font-mono select-none">
      <Header />

      <main className="grow p-4 md:p-6 max-w-400 w-full mx-auto">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div className="xl:col-span-3 h-full">
            <CartSection />
          </div>

          <div className="xl:col-span-5">
            <DesignToolSection />
          </div>

          <div className="xl:col-span-4 h-full">
            <CheckoutSection />
          </div>
        </div>
      </main>

      <footer className="w-full text-center py-4 text-[10px] uppercase font-bold tracking-wider text-graphite/60 border-t border-graphite/20">
        © 2026 The Artisan Kiln. All Rights Reserved.
      </footer>
    </div>
  );
}
