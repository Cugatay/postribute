"use client";
import emitGAEventForOnce from "@/lib/firstGAEmit";
import { motion } from "framer-motion";

interface IProps {
  eventName: string;
}

export default function GoogleTrack({ eventName }: IProps) {
  return (
    <motion.div
      onViewportEnter={() => {
        emitGAEventForOnce(eventName);
      }}
    ></motion.div>
  );
}
