// 클릭 이벤트 처리

const rootDiv = document.getElementById("root");
if (rootDiv) {
  /* addEventListener와 달리 onclick은 가장 마지막에 설정된 콜백함수를 호출해 
  첫번째 console.log는 실행되지 않음
  */
  rootDiv.onclick = (e: Event) => {
    const { isTrusted, target, bubbles } = e;
    console.log("mouse click occurs on rootDiv", isTrusted, target, bubbles);
  };
  rootDiv.onclick = (e: Event) => {
    const { isTrusted, target, bubbles } = e;
    console.log(
      "mouse click also occurs on rootDiv",
      isTrusted,
      target,
      bubbles,
    );
  };
}
export default function CopyMe() {
  return <div>CopyMe</div>;
}
