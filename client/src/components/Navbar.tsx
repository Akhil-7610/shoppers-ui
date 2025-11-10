import SearchBar from "@/components/SearchBar";
import { Bell, Home } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ShoppingCartIcon from "./ShoppingCartIcon";

const Navbar = () => {
  return (
    <div className="flex w-full items-center justify-between border-b border-gray-200 pb-4">
      {/* Left */}
      <Link href="/" className="flex item-center">
        <Image
          src="/logo.png"
          alt="shoppers"
          width={36}
          height={36}
          className="w-6 h-6 md:w-9 md:h-9"
        />
        <p className="hidden md:block text-2xl font-medium tracking-wider">SHOPPERS</p>
      </Link>
      {/* Right */}
      <div className="flex items-center gap-6">
        <SearchBar />
        <Link href="/">
        <Home className="w-4 h-4 text-gray-600"/>
        </Link>
        <Bell className="w-4 h-4 text-gray-600" />
        <ShoppingCartIcon />
        <Link href="/login">Sign in</Link>
      </div>
    </div>
  );
};

export default Navbar;
