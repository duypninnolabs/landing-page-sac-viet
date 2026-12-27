
"use client";

import { IoCheckmarkOutline, IoTimeOutline } from "react-icons/io5";

type Package = {
  name: string;
  desc: string;
  price: string;
  originalPrice?: string;
  duration?: string;
  features: string[];
  highlight?: boolean;
  link?: string;
};

const PACKAGES: Package[] = [
  {
    name: "Trải Nghiệm",
    desc: "Làm quen với màu sắc, dành cho người mới",
    price: "499K",
    features: [
      "Nhận diện tông da (ấm / lạnh / trung tính / olive)",
      "Đánh giá độ sáng da (skintone)",
      "Gợi ý màu trang phục nên dùng và nên tránh",
      "Gợi ý màu son phù hợp",
    ],
    link: "https://www.fresha.com/vi/a/sac-viet-personal-color-ha-noi-van-mieu-quoc-tu-giam-18a-pho-ngo-tat-to-snghrt49/booking?offerItems=sv%3A27166079&pId=2808945&cartId=3040d8ae-ba2a-4803-8da3-0ed9daa9736f",
  },
  {
    name: "Discovery",
    desc: "Khám phá màu sắc và ứng dụng cá nhân",
    price: "899K",
    originalPrice: "1.300.000đ",
    duration: "60 phút",
    features: [
      "Phân tích chuyên sâu bằng bộ vải màu độc quyền",
      "Test sắc thái da ấm – lạnh",
      "Test độ sáng – tối của da",
      "Test dải màu đẹp nhất và không phù hợp",
      "Tư vấn màu sắc trang phục",
      "Tư vấn tone và sản phẩm makeup",
      "Check đồ makeup mang theo (tối đa 3 món)",
      "Gợi ý phối màu theo phong cách cá nhân",
      "Tặng thẻ màu mua sắm chuyên dụng",
      "Tặng phiếu kết quả chuyên sâu",
    ],
    link: "https://www.fresha.com/vi/a/sac-viet-personal-color-ha-noi-van-mieu-quoc-tu-giam-18a-pho-ngo-tat-to-snghrt49/booking?offerItems=sv%3A26598918&pId=2808945&cartId=39e702f0-3d19-48e6-8048-0cc718a71a0f",
  },
  {
    name: "Premium",
    desc: "Phân tích chuyên sâu – Phổ biến nhất",
    price: "1.500K",
    originalPrice: "2.500.000đ",
    duration: "90 phút",
    highlight: true,
    features: [
      "Bao gồm toàn bộ nội dung gói Discovery",
      "Sử dụng thẻ đo da độc quyền",
      "Test màu trang sức phù hợp",
      "Test bảng màu tương phản",
      "Test bảng màu bổ trợ linh hoạt",
      "Tư vấn chất liệu và màu trang sức",
      "Test makeup trực tiếp lên mặt",
      "Check đồ makeup và trang phục mang theo",
      "Tặng thẻ màu mua sắm chuyên dụng",
      "Tặng phiếu kết quả chuyên sâu",
      "Tặng file kết quả cá nhân hóa makeup",
    ],
    link: "https://www.fresha.com/vi/a/sac-viet-personal-color-ha-noi-van-mieu-quoc-tu-giam-18a-pho-ngo-tat-to-snghrt49/booking?offerItems=sv%3A27168319&pId=2808945&cartId=fb017080-6780-4e19-a078-387d19f6f90a",
  },
  {
    name: "Signature",
    desc: "Định hình phong cách và hình ảnh cá nhân",
    price: "2.600K",
    originalPrice: "3.800.000đ",
    duration: "120 phút",
    features: [
      "Bao gồm toàn bộ nội dung gói Premium",
      "Test bảng màu basic (nâu, be, xám...)",
      "Test 8 tone makeup định hình vẻ đẹp",
      "Tư vấn màu tóc và kiểu tóc phù hợp",
      "Tư vấn màu lens, kính mắt",
      "Tư vấn màu và style nails",
      "Tư vấn phụ kiện phối đồ (mũ, túi, cà vạt...)",
      "Định hình phong cách và hình ảnh cá nhân",
      "Tặng sổ kết quả cá nhân hóa 25 trang",
    ],
    // Cập nhật link Fresha của gói Signature tại đây.
  },
  {
    name: "Luxury",
    desc: "Cao cấp – Nâng cấp hình ảnh toàn diện",
    price: "3.500K",
    features: [
      "Bao gồm tất cả nội dung của gói Premium",
      "Tư vấn hình ảnh từ A–Z",
      "Phân tích thời trang chuyên sâu",
      "Tư vấn dáng người, kiểu dáng, chất liệu và họa tiết",
      "Hồ sơ màu sắc và hình ảnh cá nhân hóa 45 trang",
    ],
    // Cập nhật link Fresha chính xác của gói Luxury.
  },
];

const COMPARISON = [
  { name: "Khảo sát nhu cầu khách hàng", values: [true, true, true] },
  { name: "Giới thiệu tổng quan về Personal Color", values: [true, true, true] },
  { name: "Sử dụng thẻ đo da độc quyền", values: [false, true, true] },
  { name: "Test sắc thái da ấm – lạnh", values: [true, true, true] },
  { name: "Test độ sáng – tối của da", values: [true, true, true] },
  { name: "Test dải màu đẹp nhất", values: [true, true, true] },
  { name: "Test dải màu không phù hợp", values: [true, true, true] },
  { name: "Test màu trang sức phù hợp nhất", values: [false, true, true] },
  { name: "Test bảng màu bổ trợ linh hoạt", values: [false, true, true] },
  { name: "Test bảng màu basic (nâu, be, xám...)", values: [false, false, true] },
  { name: "Test 8 tone makeup", values: [false, false, true] },
  { name: "Test bảng màu tương phản", values: [false, true, true] },
  { name: "Test makeup trực tiếp lên mặt", values: [false, true, true] },
  { name: "Check đồ makeup, trang phục mang theo", values: [true, true, true] },
  { name: "Tư vấn màu sắc trang phục", values: [true, true, true] },
  { name: "Tư vấn tone và sản phẩm makeup", values: [true, true, true] },
  { name: "Tư vấn chất liệu, màu trang sức", values: [false, true, true] },
  { name: "Tư vấn màu tóc, kiểu tóc", values: [false, false, true] },
  { name: "Tư vấn màu lens, kính mắt", values: [false, false, true] },
  { name: "Tư vấn màu và style nails", values: [false, false, true] },
  { name: "Tư vấn phụ kiện phối đồ", values: [false, false, true] },
  { name: "Định hình phong cách và hình ảnh", values: [false, false, true] },
  { name: "Thẻ màu mua sắm chuyên dụng", values: [true, true, true] },
  { name: "Phiếu kết quả tổng hợp chuyên sâu", values: [true, true, true] },
  { name: "File kết quả cá nhân hóa makeup", values: [false, true, true] },
  { name: "Sổ kết quả cá nhân hóa 25 trang", values: [false, false, true] },
];

export default function PricingSection() {
  return (
    <section
      id="pricing"
      className="py-24 bg-[#f2ecf4] scroll-mt-28"
    >
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">

        {/* TITLE */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            TƯ VẤN 1 LẦN - DÙNG CẢ ĐỜI
          </h2>

          <p className="text-on-surface-variant">
            Đầu tư cho hình ảnh là khoản đầu tư sinh lời bền vững nhất
          </p>
        </div>

        {/* PRICING CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">

          {PACKAGES.map((pkg) => (
            <div
              key={pkg.name}
              className={`p-5 bg-white rounded-3xl flex flex-col transition-all relative
                ${pkg.highlight
                  ? "border-2 border-primary shadow-xl xl:scale-[1.03] z-10"
                  : "shadow-sm border border-white"
                }`}
            >
              {pkg.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-multi-gradient text-on-primary px-4 py-2 rounded-full text-[10px] font-bold uppercase whitespace-nowrap">
                  Phổ biến nhất
                </div>
              )}

              {/* PACKAGE NAME */}
              <h3 className="text-xl font-bold mt-3 mb-2">
                {pkg.name}
              </h3>

              <p className="text-on-surface-variant mb-4 text-xs min-h-[36px]">
                {pkg.desc}
              </p>

              {/* PRICE */}
              <div className="text-3xl font-extrabold text-multi-color">
                {pkg.price}
                <span className="text-xs font-normal text-gray-500">
                  /người
                </span>
              </div>

              {/* ORIGINAL PRICE */}
              <div className="h-6 mt-1">
                {pkg.originalPrice && (
                  <span className="text-xs text-gray-400 line-through">
                    {pkg.originalPrice}
                  </span>
                )}
              </div>

              {/* DURATION */}
              <div className="min-h-[28px] mb-4">
                {pkg.duration && (
                  <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                    <IoTimeOutline size={18} />
                    {pkg.duration}
                  </div>
                )}
              </div>

              <div className="border-t border-gray-100 mb-5" />

              {/* FEATURES */}
              <ul className="space-y-3 mb-8 flex-grow">
                {pkg.features.map((feature, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2 text-xs leading-relaxed"
                  >
                    <IoCheckmarkOutline
                      size={17}
                      className="text-primary shrink-0 mt-0.5"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* BOOKING BUTTON */}
              <a
                href={pkg.link || "tel:+84961269858"}
                target={pkg.link ? "_blank" : undefined}
                rel={pkg.link ? "noopener noreferrer" : undefined}
                className={`w-full text-center cursor-pointer py-3 rounded-full font-bold text-sm transition-all duration-300
                ${pkg.highlight
                    ? "bg-multi-gradient animate-zoom text-on-primary shadow-lg shadow-primary/30"
                    : "border-2 border-primary text-primary hover-bg-multi-gradient hover:text-white"
                  }`}
              >
                {pkg.link
                  ? pkg.highlight
                    ? "Đăng ký ngay"
                    : "Đăng ký"
                  : "Liên hệ đặt lịch"}
              </a>
            </div>
          ))}
        </div>

        {/* COMPARISON TABLE */}

      </div>
    </section>
  );
}
