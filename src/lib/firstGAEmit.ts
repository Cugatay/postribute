"use client";

import emitGAEvent from "./emitGAEvent";
const localStorageName = "emitted_events";

export default function emitGAEventForOnce(eventName: string, params?: object) {
  // const abVal = localStorage.getItem("abVal") as "first" | "second";
  let emittedEvents = localStorage.getItem(localStorageName);

  if (!emittedEvents) {
    emittedEvents = "[]";
  }

  const parsedEvents: string[] = JSON.parse(emittedEvents) as string[];

  if (parsedEvents.includes(eventName)) return;

  parsedEvents.push(eventName);
  localStorage.setItem(localStorageName, JSON.stringify(parsedEvents));

  // emitGAEvent(`${abVal}-${eventName}`, params);
  // console.log("sent:", eventName);
  emitGAEvent(`${eventName}`, params);
}
