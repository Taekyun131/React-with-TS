import { Title, Subtitle, Div, Icon } from "../components";

export default function DivTest() {
  return (
    <section className="mt-4">
      <Title>DivTest</Title>
      {/* <Div className="text-center text-blue-100 bg-blue-600" height="6rem"> */}
      <Div className="text-center text-blue-100 bg-blue-600">
        {/* 캐스케이딩 - color 스타일 속성값을 명시적으로 설정하지 않으면 
            부모 요소에 설정한 속성값이 적용된다 */}
        <Icon name="home" className="text-3xl" />
        <Subtitle>Home</Subtitle>
      </Div>
    </section>
  );
}
