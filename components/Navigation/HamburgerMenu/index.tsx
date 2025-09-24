import React from "react";
import { X } from "lucide-react";
import { Sling as Hamburger } from "hamburger-react"; 
import { HamburgerList } from "@/utils/types";

const HamburgerMenu = ({ isOpen, toggleMenu }: HamburgerList) => {
  return (
    <div className="cursor-pointer relative z-10">
      {isOpen ? (
        <X size={30} onClick={toggleMenu} />
      ) : (
        <Hamburger toggled={isOpen} toggle={toggleMenu} size={24} />
      )}
    </div>
  );
};

export default HamburgerMenu;


