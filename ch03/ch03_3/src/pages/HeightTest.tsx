import { Title, Div } from "../components";

export default function HeightTest() {
  return (
    <section className="mt-4">
      <Title>HeightTest</Title>
      {/* h-40: 한 글자의 높이가 4rem이므로 열 글자에 해당하는 높이 */}
      <Div className="h-40 mt-4 text-center bg-blue-500">
        {/* h-1/2: h-40 높이의 50% */}
        <Div className="bg-blue-500 h-1/2">
          <p className="text-center text-red-50">h-1/2</p>
        </Div>
        <Div className="bg-red-500 h-1/2">
          <p className="text-center text-red-50">h-1/2</p>
        </Div>
      </Div>
    </section>
  );
}
