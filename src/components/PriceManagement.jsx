import React from "react";

const priceData = [
  { description: "Room Amount", actual: 3000, negotiated: 3000 },
  { description: "Food Amount", actual: 2000, negotiated: 2000 },
  { description: "Bar Amount", actual: 4000, negotiated: 4000 },
];

const PriceManagement = () => {
  const grandTotal = priceData.reduce((acc, item) => acc + item.negotiated, 0);

  return (
    <div className="border border-slate-200 bg-white rounded-xl p-6 w-full max-w-[1250px] font-inter">
      <h2 className="text-[16px] font-bold leading-6 text-gray-900 mb-4">
        Price Management
      </h2>

      <div className="bg-[#F9FAFB] rounded-md p-4 w-full max-w-[500px] ml-auto">
        <table className="w-full text-sm leading-5 font-medium text-gray-700 text-left">
          <thead>
            <tr>
              <th className="pb-3 text-gray-500">Description</th>
              <th className="pb-3 text-right text-gray-900">Actual Amount</th>
              <th className="pb-3 text-right text-gray-900">Negotiated Amount</th>
            </tr>
          </thead>
          <tbody>
            {priceData.map((item) => (
              <tr key={item.description}>
                <td className="py-2">{item.description}</td>
                <td className="py-2 text-right">₹{item.actual.toLocaleString()}</td>
                <td className="py-2 text-right">₹{item.negotiated.toLocaleString()}</td>
              </tr>
            ))}
            <tr className="text-gray-500">
              <td className="pt-4">Grand Total</td>
              <td className="pt-4"></td>
              <td className="pt-4 text-right text-black text-lg font-bold">
                ₹{grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PriceManagement;
