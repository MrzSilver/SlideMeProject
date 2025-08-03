import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function UseCoupon() {
  const [coupons, setCoupons] = useState([]);
  const userId = 1; // Replace with actual user ID
  
  const navigate = useNavigate();

  const handleCollectCoupon = async (userId, couponId) => {
    try {
      const discount_price = await fetch(`http://localhost:3000/api/discount/${userId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }).then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch discount data");
        }
        return res.json();
      });
      console.log('discount_price', discount_price.discount_price)
      const res = await fetch(`http://localhost:3000/api/coupon`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ user_id: userId, coupon_ID: couponId }),
      });

      if (!res.ok) {
        throw new Error("Failed to redeem coupon");
      }

      alert("Redeemed coupon successfully");
      setCoupons((prevCoupons) =>
        prevCoupons.filter((c) => c.coupon_ID !== couponId)
      );
      
      const discountPrice = discount_price.discount_price;
      
      console.log('discountPrice', discountPrice)
      navigate(`/PaymentConfirm`, { state: {data:discountPrice} })
      
    
    } catch (err) {
      console.error("Error redeeming coupon:", err);
      alert("Failed to redeem coupon");
    }
  };
    
  useEffect(() => {
    // ดึงข้อมูลคูปอง
    const fetchCoupons = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/user-coupon?user_id=" + userId);
        const data = await res.json();
        setCoupons(data);
      } catch (err) {
        console.error("Error fetching coupons:", err);
      }
    };

    fetchCoupons();
  }, []);


  return (
    <div style={{ overflow: "hidden" }}>
      {/* header */}
      <div className="fixed w-[387px] shadow-[0_0_10px_#969696] bg-[#0dc964] h-[115px] flex items-end justify-center pb-2 rounded-b-3xl z-[3000]">
        <h1 className="text-white">คูปอง</h1>
      </div>

      {/* body */}
      <div className="pt-[115px] h-[750px] flex flex-col m-6 overflow-y-auto">
        {coupons.map((coupon) => (
          <div
            key={coupon.coupon_ID}
            className="w-full h-[120px] grid grid-cols-[3fr_1fr] bg-gray-100 rounded-xl mb-3 px-3 py-3"
          >
            {/* รายละเอียดคูปอง */}
            <div className="mr-3">
              <p className="text-[#0DC964] text-xl font-semibold mb-1">
                {coupon.name_coupon}
              </p>
              <p className="text-[#A09D9D] text-xs mb-1">
                {coupon.discount_description}
              </p>
              <p className="text-[#377B48] text-sm font-medium mb-1">
                {coupon.expiry_date === '9999-12-31' || coupon.expiry_date === null
                  ? "ไม่มีวันหมดอายุ"
                  : `Exp ${new Date(coupon.expiry_date).toLocaleDateString("th-TH")}`}
              </p>
            </div>

            {/* ปุ่มใช้คูปอง */}
            <div className="flex items-center justify-center">
              <button
                 onClick={() => handleCollectCoupon(userId, coupon.coupon_ID)}
                style={{ fontSize: "15px", borderRadius: "15px" }}
                className="bg-[#FF0A0A] text-white w-full h-[30px] flex items-center justify-center hover:bg-[#EF1D33] transition"
              >
                Redeem
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UseCoupon;
