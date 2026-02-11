import React from "react";
import AppContainer from "../containers/AppContainer";
import { login } from "../api/database";

export default function LoginForm() {
  const [isInvalid, setIsInvalid] = React.useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      const response = await login({ email, password });
      console.log("Login response:", response);

      setIsInvalid(false);
    } catch {
      setIsInvalid(true);
    }
  };

  return (
    <AppContainer>
      <form onSubmit={onSubmit} className="login-form">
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
        {isInvalid && (
          <div className="alert alert-warning alert-danger mt-3" role="alert">
            Invalid email or password.
          </div>
        )}
      </form>
    </AppContainer>
  );
}
