import React from "react";
import EventListener from "./pages/EventListener";
import OnClick from "./pages/OnClick";
import ReactOnClick from "./pages/ReactOnClick";
import DispatchEent from "./pages/DispatchEvent";
import EventBubbling from "./pages/EventBubbling";
import StopPropagtion from "./pages/StopPropagation";
import VariousInputs from "./pages/VariousInputs";
import OnChange from "./pages/OnChange";
import FileInput from "./pages/FileInput";
import DragDrop from "./pages/DragDrop";
import FileDrop from "./pages/FileDrop";

export default function App() {
  return (
    <div>
      <FileDrop />
      <DragDrop />
      <FileInput />
      <OnChange />
      <VariousInputs />
      <StopPropagtion />
      <EventBubbling />
      {/* <DispatchEent />
      <ReactOnClick />
      <OnClick />
      <EventListener /> */}
    </div>
  );
}
