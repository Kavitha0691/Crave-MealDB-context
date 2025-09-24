const RestaurantFacilities = () => {
  return (
    <div className="w-full p-6 pt-8 bg-gray-100 shadow-lg">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-14 mt-6">
        Our Restaurant & Facilities
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16">
        <div className="shadow-2xl rounded-xl overflow-hidden flex items-center justify-center">
          <img
            src="/RestaurantFacility.jpg"
            alt="RestaurantFacility"
            className="object-cover w-full md:h-84"
          />
        </div>
        <div className="p-6 flex flex-col h-64 md:h-84">
          <h3 className="text-xl font-semibold mb-2">The Crave Family</h3>
          <p className="text-sm text-gray-700 mb-4 ">
            Welcome to us at Humlegårdsgatan 17 in Sturegallerian. A meeting place for large and small groups where all country flavors and community are at the center. An open kitchen that creates a closer meeting between you and our chefs. In the middle of the premises is our bar, which is large enough for both food or a few drinks. Welcome!
          </p>
        </div>
        <div className="p-6 flex flex-col h-64 md:h-84">
          <h3 className="text-xl font-semibold mb-2">Online Ordering Platform</h3>
          <p className="text-sm text-gray-700 mb-4">
            Equip your restaurant website with commission-free online ordering for pickup or delivery. Crave gives you everything you need to manage, process, and track your takeout business.
          </p>
        </div>
        <div className="shadow-2xl rounded-xl overflow-hidden flex items-center justify-center">
          <img
            src="/RestaurantFacility2.jpg"
            alt="RestaurantFacility"
            className="object-cover w-full md:h-84"
          />
        </div>

      </div>
    </div>
  );
};

export default RestaurantFacilities