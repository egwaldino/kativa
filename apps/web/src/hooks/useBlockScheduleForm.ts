"use client";

import { useState } from "react";

type PickerFieldType = "date" | "time";

function formatManualValue(value: string, type: PickerFieldType) {
  const maxDigits = type === "date" ? 8 : 4;
  const digits = value.replace(/\D/g, "").slice(0, maxDigits);

  if (type === "time") {
    return digits.length > 2 ? `${digits.slice(0, 2)}:${digits.slice(2)}` : digits;
  }

  if (digits.length > 4) {
    return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
  }
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
}

function displayToNativeValue(value: string, type: PickerFieldType) {
  if (type === "time") {
    return /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value) ? value : "";
  }

  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
  if (!match) return "";

  const [, dayText, monthText, yearText] = match;
  const day = Number(dayText);
  const month = Number(monthText);
  const year = Number(yearText);
  const parsed = new Date(Date.UTC(year, month - 1, day));

  if (
    parsed.getUTCFullYear() !== year
    || parsed.getUTCMonth() !== month - 1
    || parsed.getUTCDate() !== day
  ) return "";

  return `${yearText}-${monthText}-${dayText}`;
}

function nativeToDisplayValue(value: string, type: PickerFieldType) {
  if (type === "time") return value;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  return match ? `${match[3]}/${match[2]}/${match[1]}` : "";
}

export function useBlockScheduleForm(onClose: () => void) {
  const [submitted, setSubmitted] = useState(false);
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [date, setDate] = useState("");
  const [reason, setReason] = useState("");
  const [timeError, setTimeError] = useState("");

  function updateField(field: PickerFieldType, value: string) {
    const formattedValue = formatManualValue(value, field);
    if (field === "date") setDate(formattedValue);
    else if (field === "time") setStartTime(formattedValue);
    setTimeError("");
  }

  function updateTimeField(field: "startTime" | "endTime", value: string) {
    const formattedValue = formatManualValue(value, "time");
    if (field === "startTime") setStartTime(formattedValue);
    else setEndTime(formattedValue);
    setTimeError("");
  }

  function updatePicker(field: "date" | "startTime" | "endTime", value: string) {
    if (field === "date") setDate(nativeToDisplayValue(value, "date"));
    else if (field === "startTime") setStartTime(value);
    else setEndTime(value);
    setTimeError("");
  }

  function submit() {
    const validTime = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
    if (
      !displayToNativeValue(date, "date")
      || !validTime.test(startTime)
      || !validTime.test(endTime)
    ) {
      setSubmitted(false);
      setTimeError("Indica a data em DD/MM/AAAA e as horas em HH:MM.");
      return;
    }

    setTimeError("");
    setSubmitted(true);
  }

  function close() {
    setSubmitted(false);
    setDate("");
    setStartTime("");
    setEndTime("");
    setReason("");
    setTimeError("");
    onClose();
  }

  return {
    date,
    startTime,
    endTime,
    reason,
    timeError,
    submitted,
    datePickerValue: displayToNativeValue(date, "date"),
    startTimePickerValue: displayToNativeValue(startTime, "time"),
    endTimePickerValue: displayToNativeValue(endTime, "time"),
    updateDate: (value: string) => updateField("date", value),
    updateStartTime: (value: string) => updateTimeField("startTime", value),
    updateEndTime: (value: string) => updateTimeField("endTime", value),
    updateReason: setReason,
    updateDatePicker: (value: string) => updatePicker("date", value),
    updateStartTimePicker: (value: string) => updatePicker("startTime", value),
    updateEndTimePicker: (value: string) => updatePicker("endTime", value),
    submit,
    close,
  };
}
