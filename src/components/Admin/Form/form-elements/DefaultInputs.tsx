import { useState } from "react";
import ComponentCard from "../../common/ComponentCard";
import Label from "../Label";
import Input from "../input/InputField";
import Select from "../Select";
import { TimeIcon } from "../../icons";
import DatePicker from "../date-picker";

export default function DefaultInputs() {
  const options = [
    { value: "marketing", label: "Marketing" },
    { value: "template", label: "Template" },
    { value: "development", label: "Development" },
  ];

  const handleSelectChange = (value: string) => {
    console.log("Selected value:", value);
  };

  return (
    <ComponentCard title="Judul, Status, Tanggal & Jam Publish">
      <div className="space-y-6">
        {/* Judul */}
        <div>
          <Label htmlFor="input">Judul Berita/Profil/Layanan</Label>
          <Input type="text" id="input" placeholder="Judul Berita/Profil/Layanan" />
        </div>

        {/* Status */}
        <div>
          <Label>Status</Label>
          <Select
            options={options}
            placeholder="Select an option"
            onChange={handleSelectChange}
            className=""
          />
        </div>

        {/* Tanggal Publish */}
        <div>
          <DatePicker
            id="date-picker"
            label="Tanggal Publish"
            placeholder="Select a date"
            onChange={(dates, currentDateString) => {
              console.log({ dates, currentDateString });
            }}
          />
        </div>

        {/* Jam Publish */}
        <div>
          <Label htmlFor="tm">Jam Publish</Label>
          <div className="relative">
            <Input type="time" id="tm" name="tm" onChange={(e) => console.log(e.target.value)} />
            <span className="absolute text-gray-500 -translate-y-1/2 pointer-events-none right-3 top-1/2">
              <TimeIcon className="size-6" />
            </span>
          </div>
        </div>
      </div>
    </ComponentCard>
  );
}
