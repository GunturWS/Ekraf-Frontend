import { useEffect } from "react";
import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.css";
import Label from "./Label";
import { CalenderIcon } from "../icons";
import Hook = flatpickr.Options.Hook;
import DateOption = flatpickr.Options.DateOption;

type PropsType = {
  id: string;
  mode?: "single" | "multiple" | "range" | "time";
  onChange?: Hook | Hook[];
  defaultDate?: DateOption;
  label?: string;
  placeholder?: string;
};

export default function DatePicker({
  id,
  mode,
  onChange,
  label,
  defaultDate,
  placeholder,
}: PropsType) {
  useEffect(() => {
    // Inisialisasi Flatpickr
    const instances = flatpickr(`#${id}`, {
      mode: mode || "single",
      dateFormat: "Y-m-d",
      defaultDate,
      onChange,
      static: false, // popup muncul saat klik
      appendTo: document.body, // pastikan popup tidak tertutupi
    });

    // Ambil instance pertama (selector ID pasti unik)
    const fpInstance = Array.isArray(instances) ? instances[0] : instances;

    return () => {
      fpInstance.destroy();
    };
  }, [mode, onChange, id, defaultDate]);

  return (
    <div>
      {label && <Label htmlFor={id}>{label}</Label>}

      <div className="relative">
        <input
          id={id}
          placeholder={placeholder}
          className="
            h-11 w-full rounded-lg border border-gray-300 
            px-4 py-2.5 text-sm placeholder:text-gray-400 
            bg-white text-gray-800
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
          "
        />

        <span className="absolute text-gray-500 -translate-y-1/2 pointer-events-none right-3 top-1/2">
          <CalenderIcon className="size-6" />
        </span>
      </div>
    </div>
  );
}
