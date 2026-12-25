import { useSelector } from "react-redux";
import Cart from "./cart";
import ListSeat from "./list-seat";
import "./booking.css";

const BookingSeat = () => {
  const { listSeat, listCart } = useSelector((state) => state.bookingSeat);

  // Thống kê nhanh trạng thái ghế từ Redux store
  const allSeats = listSeat
    .filter((row) => row.hang !== "")
    .flatMap((row) => row.danhSachGhe);
  const totalSeats = allSeats.length;
  const bookedCount = allSeats.filter((seat) => seat.daDat).length;
  const selectedCount = listCart.length;
  const availableCount = totalSeats - bookedCount - selectedCount;

  return (
    <div className="booking-page">
      <div className="booking-overlay px-4 py-8 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <header className="mb-7 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="text-center md:text-left">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Đặt Vé <span className="text-amber-400">Xem Phim</span>
              </h1>
            </div>

            {/* Thống kê số lượng ghế */}
            <div className="mx-auto grid w-full max-w-sm grid-cols-3 gap-2.5 text-center sm:gap-3 md:mx-0 md:w-auto md:max-w-none">
              <div className="rounded-xl border border-white/10 bg-slate-950/70 px-3.5 py-2 backdrop-blur-md">
                <p className="text-lg font-extrabold text-white">
                  {availableCount}
                </p>
                <p className="text-[11px] text-slate-400">Còn trống</p>
              </div>
              <div className="rounded-xl border border-emerald-400/25 bg-emerald-950/50 px-3.5 py-2 backdrop-blur-md">
                <p className="text-lg font-extrabold text-emerald-300">
                  {selectedCount}
                </p>
                <p className="text-[11px] text-emerald-200/80">Đang chọn</p>
              </div>
              <div className="rounded-xl border border-amber-400/25 bg-amber-950/40 px-3.5 py-2 backdrop-blur-md">
                <p className="text-lg font-extrabold text-amber-300">
                  {bookedCount}
                </p>
                <p className="text-[11px] text-amber-200/80">Đã đặt</p>
              </div>
            </div>
          </header>

          {/* Main layout */}
          <main className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(320px,1fr)] items-start">
            <ListSeat />
            <Cart />
          </main>
        </div>
      </div>
    </div>
  );
};

export default BookingSeat;
