import { useSelector } from "react-redux";
import Seat from "./seat";

const ListSeat = () => {
  const listSeat = useSelector((state) => state.bookingSeat.listSeat);
  const headerRow = listSeat.find((row) => row.hang === "");
  const seatRows = listSeat.filter((row) => row.hang !== "");

  return (
    <section className="rounded-2xl border border-white/10 bg-slate-950/75 p-4 sm:p-7 backdrop-blur-md shadow-2xl">
      {/* Màn hình chiếu */}
      <div className="mx-auto mb-7 max-w-2xl px-2">
        <div className="cinema-screen" />
        <div className="cinema-screen-glow flex items-start justify-center pt-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-amber-200/90">
            Màn hình chiếu
          </span>
        </div>
      </div>

      {/* Sơ đồ ghế */}
      <div className="overflow-x-auto pb-2">
        <div className="min-w-[500px] space-y-2.5">
          {/* Hàng đánh số cột 1 - 12 */}
          {headerRow && (
            <div className="seat-grid mb-1">
              <span />
              {headerRow.danhSachGhe.slice(0, 6).map((col) => (
                <span
                  key={col.soGhe}
                  className="text-center text-xs sm:text-sm font-bold text-amber-300"
                >
                  {col.soGhe}
                </span>
              ))}
              <span aria-hidden="true" />
              {headerRow.danhSachGhe.slice(6).map((col) => (
                <span
                  key={col.soGhe}
                  className="text-center text-xs sm:text-sm font-bold text-amber-300"
                >
                  {col.soGhe}
                </span>
              ))}
            </div>
          )}

          {/* Các hàng ghế A - J */}
          {seatRows.map((row) => (
            <div key={row.hang} className="seat-grid">
              <span className="text-center text-sm sm:text-base font-extrabold text-amber-400">
                {row.hang}
              </span>

              {row.danhSachGhe.slice(0, 6).map((seat, idx) => (
                <Seat key={seat.soGhe} seat={seat} seatNumber={idx + 1} />
              ))}

              {/* Lối đi giữa */}
              <span aria-hidden="true" />

              {row.danhSachGhe.slice(6).map((seat, idx) => (
                <Seat key={seat.soGhe} seat={seat} seatNumber={idx + 7} />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Chú thích trạng thái ghế */}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-slate-200">
          <div className="flex items-center gap-2">
            <span className="inline-block h-4 w-5 rounded seat-available" />
            <span>Ghế chưa đặt</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block h-4 w-5 rounded seat-selected" />
            <span>Ghế đang chọn</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block h-4 w-5 rounded seat-booked" />
            <span>Ghế đã đặt</span>
          </div>
        </div>
        <p className="text-xs text-slate-400">
          Nhấn vào ghế trống để chọn hoặc bỏ chọn
        </p>
      </div>
    </section>
  );
};

export default ListSeat;
