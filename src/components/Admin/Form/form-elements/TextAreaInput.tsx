import { useState } from "react";
import { Editor } from "@tinymce/tinymce-react";
import ComponentCard from "../../common/ComponentCard";
import Label from "../Label";

export default function TextAreaInput() {
  const [message, setMessage] = useState("");

  return (
    <ComponentCard title="Isi Berita" desc="Masukkan isi berita di bawah ini.">
      <div className="space-y-6">
        <div>
          <Label>Konten</Label>
          <Editor
            apiKey="no-api-key" // pakai dummy key untuk lokal/testing
            value={message}
            onEditorChange={(content) => setMessage(content)}
            init={{
              height: 400,
              menubar: true,
              plugins: [
                "advlist autolink lists link image charmap print preview anchor",
                "searchreplace visualblocks code fullscreen",
                "insertdatetime media table paste code help wordcount",
              ],
              toolbar:
                "undo redo | formatselect | bold italic backcolor | " +
                "alignleft aligncenter alignright alignjustify | " +
                "bullist numlist outdent indent | removeformat | help",
            }}
          />
        </div>
      </div>
    </ComponentCard>
  );
}
