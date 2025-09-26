import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu, X } from "lucide-react";

export default function NavigationBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="border b">
      <nav className="container py-4  ">
        <div className="flex gap-8 items-center">
          <p className="text-[30px]">
            <span className="text-blue-700">Lanka</span>Stay.
          </p>
          <div className="hidden lg:flex ml-auto gap-8 items-center">
            <a href="#" className=" navlist">
              <span className="text-blue-700">Home</span>
            </a>
            <a href="#" className="navlist">
              Hotels
            </a>
            <a href="#" className="navlist">
              Rooms
            </a>
            <a href="#" className="navlist">
              About
            </a>
            <a href="#" className="navlist">
              Contact
            </a>
            <Link to="/login">
            <button className="bg text-white rounded-[10px] bgh px-8 py-2 text-[18px] ml-5 font-[500]">
              Log in
            </button>
            </Link>
          </div>
          <Sheet>
            <SheetTrigger asChild className="block lg:hidden ml-auto">
              <button className=" p-2 rounded-md hover:bg-gray-100">
                <Menu className="h-6 w-6" />
              </button>
            </SheetTrigger>

            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-4 mt-4 ">
                <a href="#" className=" navlist">
                  <span className="text-blue-700">Home</span>
                </a>
                <a href="#" className="navlist">
                  Hotels
                </a>
                <a href="#" className="navlist">
                  Rooms
                </a>
                <a href="#" className="navlist">
                  About
                </a>
                <a href="#" className="navlist">
                  Contact
                </a>
                <Link to="/login">
                <button className="bg text-white rounded-[10px] bgh px-8 py-2 text-[18px] font-[500] w-[50%] mt-4">
                  Log in
                </button>
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </div>
  );
}
