// 부트스트랩 스타일링 코드
export default function Bootstrap() {
  return (
    <form>
      {/*   변경 전 <div class="mb-3"> */}
      <div className="mb-3">
        {/* <label for="exampleInputEmail1" class="form-label"> */}
        <label htmlFor="exampleInputEmail1" className="form-label">
          Email address
        </label>
        {/* <input
          type="email"
          class="form-control"
          id="exampleInputEmail1"
          aria-describedby="emailHelp"
        /> */}
        <input
          type="email"
          className="form-control"
          id="exampleInputEmail1"
          aria-describedby="emailHelp"
        />
        {/* <div id="emailHelp" class="form-text"> */}
        <div id="emailHelp" className="form-text">
          We'll never share your email with anyone else.
        </div>
      </div>
      {/* <div class="mb-3"> */}
      <div className="mb-3">
        {/* <label for="exampleInputPassword1" class="form-label"> */}
        <label htmlFor="exampleInputPassword1" className="form-label">
          Password
        </label>
        {/* <input
          type="password"
          class="form-control"
          id="exampleInputPassword1"
        /> */}
        <input
          type="password"
          className="form-control"
          id="exampleInputPassword1"
        />
      </div>
      {/* <div class="mb-3 form-check"> */}
      <div className="mb-3 form-check">
        {/* <input type="checkbox" class="form-check-input" id="exampleCheck1" /> */}
        <input
          type="checkbox"
          className="form-check-input"
          id="exampleCheck1"
        />
        {/* <label class="form-check-label" for="exmapleCheck1">
          Check me out
        </label> */}
        <label className="form-check-label" htmlFor="exmapleCheck1">
          Check me out
        </label>
      </div>
      {/* <button type="submit" class="btn btn-primary"> */}
      <button type="submit" className="btn btn-primary">
        Submit
      </button>
    </form>
  );
}
