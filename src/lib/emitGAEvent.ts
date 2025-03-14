import { sendGAEvent } from "@next/third-parties/google";

export default function emitGAEvent(eventName: string, params?: object) {
  sendGAEvent("event", eventName, params ?? {});
}
