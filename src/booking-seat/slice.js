/**
 * Redux Toolkit Slice cho bài tập Đặt Vé Xem Phim
 *
 * Trạng thái thay đổi của giao diện lưu tại Redux store:
 * - listSeat: Danh sách hàng ghế và trạng thái đã đặt (daDat)
 * - listCart: Danh sách ghế người dùng đang chọn
 * - customerName: Tên khách hàng đặt vé
 * - bookingHistory: Lịch sử các lần xác nhận đặt vé thành công
 * - lastNotice: Thông báo sau khi thao tác đặt vé
 */

import { createSlice } from "@reduxjs/toolkit";
import data from "./data.json";

const initialState = {
  listSeat: data,
  listCart: [],
  customerName: "",
  bookingHistory: [],
  lastNotice: null,
};

const findSeatIndexInCart = (soGhe, listCart) => {
  return listCart.findIndex((seat) => seat.soGhe === soGhe);
};

const bookingSeatSlice = createSlice({
  name: "bookingSeat",
  initialState,
  reducers: {
    // Action creator: chọn hoặc bỏ chọn một ghế
    onSelectSeat: (state, action) => {
      const seat = action.payload;
      if (!seat || seat.daDat || !seat.gia) return;

      const index = findSeatIndexInCart(seat.soGhe, state.listCart);
      if (index !== -1) {
        state.listCart.splice(index, 1);
      } else {
        state.listCart.push(seat);
      }
      state.lastNotice = null;
    },

    // Action creator: hủy một ghế từ bảng danh sách ghế đang chọn
    onRemoveSeat: (state, action) => {
      const soGhe = action.payload;
      state.listCart = state.listCart.filter((seat) => seat.soGhe !== soGhe);
    },

    // Action creator: bỏ chọn tất cả ghế đang chọn
    onClearSelection: (state) => {
      state.listCart = [];
    },

    // Action creator: cập nhật tên khách hàng
    onSetCustomerName: (state, action) => {
      state.customerName = action.payload;
    },

    // Action creator: xác nhận đặt các ghế đang chọn
    onConfirmBooking: (state) => {
      if (state.listCart.length === 0) return;

      const selectedCodes = new Set(state.listCart.map((seat) => seat.soGhe));
      const bookedSeats = state.listCart.map((seat) => seat.soGhe);
      const totalAmount = state.listCart.reduce(
        (sum, seat) => sum + (seat.gia || 0),
        0
      );
      const finalName = state.customerName.trim() || "Khách hàng";

      // Đánh dấu các ghế đã chọn thành đã đặt (daDat: true)
      state.listSeat.forEach((row) => {
        if (!row.hang) return;
        row.danhSachGhe.forEach((seat) => {
          if (selectedCodes.has(seat.soGhe)) {
            seat.daDat = true;
          }
        });
      });

      // Lưu vào lịch sử đặt vé
      const record = {
        id: `BK-${Date.now().toString().slice(-6)}`,
        customerName: finalName,
        seats: bookedSeats,
        totalAmount,
        createdAt: new Date().toLocaleTimeString("vi-VN", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      state.bookingHistory.unshift(record);
      state.lastNotice = {
        type: "success",
        message: `Đặt thành công ${bookedSeats.length} ghế (${bookedSeats.join(", ")}) cho ${finalName}.`,
      };

      // Reset giỏ hàng và ô nhập tên
      state.listCart = [];
      state.customerName = "";
    },

    // Action creator: đóng thông báo
    onDismissNotice: (state) => {
      state.lastNotice = null;
    },
  },
});

export const {
  onSelectSeat,
  onRemoveSeat,
  onClearSelection,
  onSetCustomerName,
  onConfirmBooking,
  onDismissNotice,
} = bookingSeatSlice.actions;

export default bookingSeatSlice.reducer;
