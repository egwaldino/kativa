"use client";

import { useBlockScheduleForm } from "@/hooks/use-block-schedule-form";
import { BlockScheduleModal } from "./blockScheduleModal";

export function BlockScheduleContainer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const form = useBlockScheduleForm(onClose);

  return (
    <BlockScheduleModal
      open={open}
      date={form.date}
      startTime={form.startTime}
      endTime={form.endTime}
      reason={form.reason}
      timeError={form.timeError}
      submitted={form.submitted}
      datePickerValue={form.datePickerValue}
      startTimePickerValue={form.startTimePickerValue}
      endTimePickerValue={form.endTimePickerValue}
      onClose={form.close}
      onSubmit={form.submit}
      onDateChange={form.updateDate}
      onStartTimeChange={form.updateStartTime}
      onEndTimeChange={form.updateEndTime}
      onReasonChange={form.updateReason}
      onDatePickerChange={form.updateDatePicker}
      onStartTimePickerChange={form.updateStartTimePicker}
      onEndTimePickerChange={form.updateEndTimePicker}
    />
  );
}
