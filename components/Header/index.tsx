import Image from "next/image";

const Header = () => {
  return (
    <header className="">
      <div className="flex flex-row items-center justify-center px-6 py-4 bg-gray-100 gap-4 shadow-xl">
        <Image
          src="/restaurant-logo.png"
          alt="Restaurant Logo"
          width={60}
          height={60}
          className="w-16 h-auto"
        />
        <h1 className="text-center capitalize text-3xl font-bold text-black">
          crave
        </h1>
      </div>
    </header>
  );
};

export default Header;
