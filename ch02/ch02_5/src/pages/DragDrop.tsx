// 드래그 앤 드롭 구현
import type { DragEvent } from "react";

export default function DragDrop() {
  const onDragStart = (e: DragEvent<HTMLElement>) => {
    console.log("onDragStart", e.dataTransfer);
  };

  const onDragEnd = (e: DragEvent<HTMLElement>) => {
    console.log("onDragEnd", e.dataTransfer);
  };
  // 웹 브라우저는 기본으로 drop 이벤트가 발생하지 않도록 설계되어 있어 preventDefault 호출
  // preventDefault: 이벤트 발생 시 이 이벤트와 관련된 웹 브라우저의 기본 구현 내용을 실행하지 않음
  const onDragOver = (e: DragEvent) => e.preventDefault();

  // 파일을 드롭할 때 웹 브라우저는 드롭한 파일을 새로운 창을 열어 보여줘서 preventDefault 호출
  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    console.log("onDrop", e.dataTransfer);
  };

  return (
    <div>
      <p>Drag&Drop</p>
      <div draggable onDragStart={onDragStart} onDragEnd={onDragEnd}>
        <h1>Drag Me</h1>
      </div>
      <div onDrop={onDrop} onDragOver={onDragOver}>
        <h1>Drop over Me</h1>
      </div>
    </div>
  );
}
