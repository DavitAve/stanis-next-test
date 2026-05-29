"use client";

const NAV_ITEMS = [
  { label: "Home", href: "#" },
  { label: "Shop", href: "#" },
  { label: "Collections", href: "#" },
  { label: "About Us", href: "#" },
];

export default function Header() {
  return (
    <header className="w-full bg-clay border-b-3 border-graphite p-4 flex justify-center md:justify-between items-center">
      <div className="flex md:flex-row flex-col items-center gap-2 md:gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold md:text-left text-center tracking-wider uppercase text-graphite">
            Ceramic Tile Order Form
          </h1>
          <p className="text-xs uppercase md:text-left text-center tracking-widest text-graphite/80 font-semibold">
            The Artisan Kiln
          </p>
        </div>
      </div>

      <nav className="hidden md:flex gap-6 text-xs font-bold uppercase tracking-wider">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="text-graphite hover:text-denim hover:underline transition-colors duration-150"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
