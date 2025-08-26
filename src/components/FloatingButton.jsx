/* eslint-disable no-unused-vars */
import React from "react";
import { MessageSquare } from "lucide-react";
import { useDispatch } from "react-redux";
import { openAppointment } from "../features/appointmentSlice";

export default function FloatingButton() {
  const dispatch = useDispatch();

  return (
    <button
      onClick={() => dispatch(openAppointment())}
      className="fixed bottom-6 right-6 bg-purple-600 hover:bg-purple-700 text-white p-4 rounded-full shadow-lg transition z-40"
    >
      <MessageSquare size={24} />
    </button>
  );
}
