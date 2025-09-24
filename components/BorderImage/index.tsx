import Image from "next/image";

export default function BorderImage() {
  return (
    <>
      <div className="bg-gray-100 flex justify-center items-center  ">
        <div className="relative w-[80%] h-40 sm:h-64 md:h-46  overflow-hidden">
          <Image
            src="/border.png"
            alt="Decorative Border"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>
    </>
  );
}