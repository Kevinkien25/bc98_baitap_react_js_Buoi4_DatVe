import { useDispatch, useSelector } from "react-redux";
import {
  onClearSelection,
  onConfirmBooking,
  onDismissNotice,
  onRemoveSeat,
  onSetCustomerName,
} from "./slice";

const formatCurrency = (amount) => {
  return `${(amount || 0).toLocaleString("vi-VN")} đ`;
};

const Cart = () => {
  const dispatch = useDispatch();
  const { listCart, customerName, bookingHistory, lastNotice } = useSelector(
    (state) => state.bookingSeat
  );

  const totalAmount = listCart.reduce((sum, seat) => sum + (seat.gia || 0), 0);

  return (
    <aside className="space-y-4 lg:sticky lg:top-6">
      <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-5 sm:p-6 backdrop-blur-md shadow-2xl">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-white">
              Danh sách ghế bạn chọn
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Đồng giá 75.000 đ / ghế
            </p>
          </div>
          <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-full bg-emerald-500/20 px-2.5 text-sm font-bold text-emerald-300 ring-1 ring-emerald-400/30">
            {listCart.length}
          </span>
        </div>

        {/* Thông báo kết quả đặt vé */}
        {lastNotice && (
          <div className="mb-4 flex items-start justify-between gap-3 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-2.5 text-xs sm:text-sm text-emerald-100">
            <span>{lastNotice.message}</span>
            <button
              type="button"
              onClick={() => dispatch(onDismissNotice())}
              aria-label="Đóng thông báo"
              className="shrink-0 text-emerald-200/80 hover:text-white cursor-pointer"
            >
              ✕
            </button>
          </div>
        )}

        {/* Bảng ghế đang chọn */}
        <div className="overflow-hidden rounded-xl border border-white/10 bg-slate-900/50">
          <div className="grid grid-cols-[1fr_1fr_auto] border-b border-white/10 bg-white/5 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-300">
            <span>Số ghế</span>
            <span className="text-right">Giá</span>
            <span className="pl-4 text-center">Hủy</span>
          </div>

          {listCart.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-slate-400">
              Chưa có ghế nào được chọn.
              <br />
              <span className="text-xs text-slate-500">
                Chọn ghế bên sơ đồ để bắt đầu đặt vé.
              </span>
            </div>
          ) : (
            <div className="cart-scroll max-h-60 divide-y divide-white/10 overflow-y-auto">
              {listCart.map((seat) => (
                <div
                  key={seat.soGhe}
                  className="grid grid-cols-[1fr_1fr_auto] items-center px-4 py-2.5 text-sm"
                >
                  <span className="inline-flex w-fit items-center rounded-md bg-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-300 ring-1 ring-emerald-400/30">
                    {seat.soGhe}
                  </span>
                  <span className="text-right font-semibold text-amber-300">
                    {formatCurrency(seat.gia)}
                  </span>
                  <div className="pl-4 text-center">
                    <button
                      type="button"
                      onClick={() => dispatch(onRemoveSeat(seat.soGhe))}
                      aria-label={`Hủy ghế ${seat.soGhe}`}
                      title={`Hủy ghế ${seat.soGhe}`}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-rose-500/15 text-rose-400 transition hover:bg-rose-500 hover:text-white cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tổng tiền */}
          <div className="flex items-center justify-between border-t border-white/10 bg-white/5 px-4 py-3">
            <span className="text-sm font-semibold text-slate-200">
              Tổng tiền
            </span>
            <span className="text-lg font-extrabold text-amber-300">
              {formatCurrency(totalAmount)}
            </span>
          </div>
        </div>

        {/* Tên khách hàng */}
        <div className="mt-4">
          <label
            htmlFor="customer-name"
            className="mb-1.5 block text-xs font-medium text-slate-300"
          >
            Họ tên khách hàng (không bắt buộc)
          </label>
          <input
            id="customer-name"
            type="text"
            value={customerName}
            onChange={(e) => dispatch(onSetCustomerName(e.target.value))}
            placeholder="Ví dụ: Nguyễn Văn A"
            className="w-full rounded-xl border border-white/15 bg-slate-900/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
          />
        </div>

        {/* Các nút thao tác */}
        <div className="mt-4 flex flex-col gap-2.5">
          <button
            type="button"
            disabled={listCart.length === 0}
            onClick={() => dispatch(onConfirmBooking())}
            className="w-full rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-4 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          >
            Xác nhận đặt vé
          </button>

          {listCart.length > 0 && (
            <button
              type="button"
              onClick={() => dispatch(onClearSelection())}
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white cursor-pointer"
            >
              Bỏ chọn tất cả
            </button>
          )}
        </div>
      </div>

      {/* Lịch sử đặt vé trong phiên */}
      {bookingHistory.length > 0 && (
        <div className="rounded-2xl border border-white/10 bg-slate-950/75 p-4 sm:p-5 backdrop-blur-md shadow-xl">
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-300">
            Vé đã xác nhận ({bookingHistory.length})
          </h3>
          <div className="cart-scroll max-h-48 space-y-2.5 overflow-y-auto pr-1">
            {bookingHistory.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-white/10 bg-slate-900/60 p-3 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-white">
                    {item.customerName}
                  </span>
                  <span className="text-slate-400">
                    {item.id} • {item.createdAt}
                  </span>
                </div>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <span className="text-emerald-300 font-medium">
                    Ghế: {item.seats.join(", ")}
                  </span>
                  <span className="font-bold text-amber-300">
                    {formatCurrency(item.totalAmount)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
};

export default Cart;
