import React from "react";
import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu, X } from "lucide-react";

export default function Navbar() {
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
            <button className="bg text-white rounded-[10px] bgh px-8 py-2 text-[18px] ml-5 font-[500]">
              Log in
            </button>
            
          </div>
          <Sheet>
            {/* Trigger button (hamburger icon) */}
            <SheetTrigger asChild className="block lg:hidden ml-auto">
              <button className=" p-2 rounded-md hover:bg-gray-100">
                <Menu className="h-6 w-6" />
              </button>
            </SheetTrigger>

            {/* Slide-out panel */}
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
                <button className="bg text-white rounded-[10px] bgh px-8 py-2 text-[18px] font-[500] w-[50%] mt-4">
                  Log in
                </button>
              </nav>
            </SheetContent>
          </Sheet>

          

          {/* <button
            className="lg:hidden focus:outline-none"
            onClick={() => setMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button> */}
        </div>
        {/* <div
          className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 z-50 ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex justify-between items-center p-4 border-b">
            <h2 className="text-lg font-semibold">Menu</h2>
            <button
              onClick={() => setMenuOpen(false)}
              className="focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <X className="w-7 h-7" />
            </button>
          </div>

          <div className="flex flex-col p-4 space-y-4  text-gray-700">
            <a href="#" className="hover:text-red-500">
              Home
            </a>
            <a href="#" className="hover:text-red-500">
              Products
            </a>
            <a href="#" className="hover:text-red-500">
              Recipes
            </a>
            <a href="#" className="hover:text-red-500">
              About Us
            </a>
            <a href="#" className="hover:text-red-500">
              Contact
            </a>
          </div>
        </div>
        {menuOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-40 z-40"
            onClick={() => setMenuOpen(false)}
          />
        )} */}
      </nav>
    </div>
  );
}
