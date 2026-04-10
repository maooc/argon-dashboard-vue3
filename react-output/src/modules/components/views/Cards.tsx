const Cards = () => {
  return (
    <div className="w-full">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold mb-6">Cards</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white border rounded-lg shadow-sm">
            <div className="p-4 border-b">
              <h4 className="font-semibold">Card Header</h4>
            </div>
            <div className="p-4">
              <p className="text-gray-600">
                Some quick example text to build on the card title and make up the bulk of the card's content.
              </p>
            </div>
          </div>

          <div className="bg-white border rounded-lg shadow-sm">
            <div className="p-4">
              <h4 className="font-semibold mb-2">Card Title</h4>
              <p className="text-gray-600 text-sm">
                Some quick example text to build on the card title and make up the bulk of the card's content.
              </p>
              <button className="mt-4 bg-indigo-410 text-white px-3 py-1 text-sm rounded">
                Go somewhere
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-r from-indigo-410 to-indigo-500 rounded-lg shadow-sm text-white">
            <div className="p-4">
              <h4 className="font-semibold mb-2">Gradient Card</h4>
              <p className="text-white/80 text-sm">
                Some quick example text to build on the card title and make up the bulk of the card's content.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cards;
