"use client";

import { useRef, type ChangeEvent } from "react";

export function useNativePicker(onChange: (value: string) => void) {
  const pickerRef = useRef<HTMLInputElement>(null);

  function openPicker() {
    const picker = pickerRef.current;
    if (!picker) return;

    try {
      if (typeof picker.showPicker === "function") picker.showPicker();
      else {
        picker.focus();
        picker.click();
      }
    } catch {
      picker.focus();
    }
  }

  function handlePickerChange(event: ChangeEvent<HTMLInputElement>) {
    onChange(event.currentTarget.value);
  }

  return { pickerRef, openPicker, handlePickerChange };
}
