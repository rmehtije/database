import AdminContainer from "../containers/AdminCointainer";

export default function LoginForm() {
  return (
    <AdminContainer>
      <form>
        <div className="form-group">
          <label htmlFor="email">Email address</label>
          <input
            type="email"
            className="form-control"
            id="email"
            placeholder="Enter email"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            className="form-control"
            id="password"
            placeholder="Password"
            required
          />
        </div>

        <button type="submit" className="btn btn-primary btn-block">
          Sign In
        </button>
      </form>
    </AdminContainer>
  );
}
