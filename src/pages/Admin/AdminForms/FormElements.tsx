import PageMeta from "../../../components/Admin/common/PageMeta";
import PageBreadcrumb from "../../../components/Admin/common/PageBreadCrumb";
import DefaultInputs from "../../../components/Admin/Form/form-elements/DefaultInputs";
import InputGroup from "../../../components/Admin/Form/form-elements/InputGroup";
import DropzoneComponent from "../../../components/Admin/Form/form-elements/DropZone";
import TextAreaInput from "../../../components/Admin/Form/form-elements/TextAreaInput";

// import CheckboxComponents from "../../components/form/form-elements/CheckboxComponents";
// import RadioButtons from "../../components/form/form-elements/RadioButtons";
// import ToggleSwitch from "../../components/form/form-elements/ToggleSwitch";
// import FileInputExample from "../../components/form/form-elements/FileInputExample";
// import SelectInputs from "../../components/form/form-elements/SelectInputs";
// import InputStates from "../../components/form/form-elements/InputStates";

export default function FormElements() {
  return (
    <div>
      <PageMeta
        title="React.js Form Elements Dashboard | TailAdmin - React.js Admin Dashboard Template"
        description="This is React.js Form Elements  Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />
      <PageBreadcrumb pageTitle="From Elements" />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="space-y-6">
          <DefaultInputs />
          <TextAreaInput />
          {/* <InputStates /> */}
        </div>
        <div className="space-y-6">
          <InputGroup />
          {/* <FileInputExample /> */}

          <DropzoneComponent />
          {/* <CheckboxComponents />
          <RadioButtons />
          <ToggleSwitch /> */}
          {/* <DropzoneComponent /> */}
        </div>
      </div>
    </div>
  );
}
