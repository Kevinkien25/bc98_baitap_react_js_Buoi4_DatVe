import { useDispatch, useSelector } from "react-redux";
import { onSelectSeat } from "./slice";

const Seat = ({ seat, seatNumber }) => {
  const dispatch = useDispatch();
  const isSelected = useSelector((state) =>
    state.bookingSeat.listCart.some((item) => item.soGhe === seat.soGhe)
  );

  const handleSelect = () => {
    if (seat.daDat) return;
    dispatch(onSelectSeat(seat));
  };

  let stateClass = "seat-available cursor-pointer";
  let statusText = "Còn trống";

  if (seat.daDat) {
    stateClass = "seat-booked";
    statusText = "Đã đặt";
  } else if (isSelected) {
    stateClass = "seat-selected cursor-pointer";
    statusText = "Đang chọn";
  }

  const priceText = seat.gia
    ? `${seat.gia.toLocaleString("vi-VN")} đ`
    : "Không khả dụng";

  return (
    <button
      type="button"
      disabled={seat.daDat}
      onClick={handleSelect}
      aria-label={`Ghế ${seat.soGhe} - ${statusText} - ${priceText}`}
      aria-pressed={isSelected}
      title={
        seat.daDat
          ? `Ghế ${seat.soGhe} (Đã đặt)`
          : `Ghế ${seat.soGhe} • ${priceText}`
      }
      className={`seat-btn h-8 sm:h-9 w-full rounded-md text-xs font-bold flex items-center justify-center select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${stateClass}`}
    >
      {seatNumber}
    </button>
  );
};

export default Seat;
