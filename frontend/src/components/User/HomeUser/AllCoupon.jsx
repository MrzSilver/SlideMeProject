import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function AllCoupon() {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);

  const userId = 1 // Replace with actual user ID

  const handleCollectCoupon = async (userId, coupon) => {
    fetch("http://localhost:3000/api/user-coupon", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ user_id : userId , coupon_ID : coupon.coupon_ID }),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to redeem coupon");
        }
        alert(`Redeemed coupon: ${coupon.name_coupon}`);
        setCoupons((prevCoupons) =>
          prevCoupons.filter((c) => c.coupon_ID !== coupon.coupon_ID)
        );
      })
      .catch((err) => {
        console.error("Error redeeming coupon:", err);
        alert("Failed to redeem coupon");
      });
  }

  useEffect(() => {
    fetch(`http://localhost:3000/api/coupons?user_id=${userId}`) 
      .then((res) => res.json())
      .then((data) => {
        setCoupons(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching coupons:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading coupons...</p>;

  return (
    <div style={{ overflow: "hidden" }}>
      {/* header */}
      <div className="fixed w-[387px] shadow-[0_0_10px_#969696] bg-[#0dc964] h-[115px] flex items-end justify-center pb-2 rounded-b-3xl z-[3000]"> 
        <h1 className="text-white">คูปอง</h1>
      </div>

      {/* body */}
      <div className="pt-[115px] h-[750px] flex flex-col m-6 overflow-x-hidden overflow-y-auto scrollbar-thin scrollbar-thumb-[#0dc964] scrollbar-track-gray-200">
        {coupons.length === 0 ? (
          <p>No coupons available</p>
        ) : (
          coupons.map((coupon) => (
            <div
              key={coupon.coupon_ID}
              className="border rounded-xl p-4 shadow bg-white mb-4"
            >
              <h3 className="font-semibold text-lg">{coupon.name_coupon}</h3>
              <p>{coupon.discount_description}</p>
              <p className="text-sm text-gray-600">
                Discount: {coupon.discount_price} บาท
              </p>
              <p className="text-sm text-red-500">
                Expiry: {new Date(coupon.expiry_date).toLocaleDateString()}
              </p>
              <button
                className="mt-2 px-4 py-2 bg-[#0dc964] text-white rounded-full shadow hover:bg-[#0bb653] transition "
                onClick={() => handleCollectCoupon(userId, coupon) }
              >
                Redeem
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default AllCoupon;
