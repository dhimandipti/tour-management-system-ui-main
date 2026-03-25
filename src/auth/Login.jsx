
 function Login() {
  function handleSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    console.log({ email, password });

    alert("Login Successful!");

    form.reset();
  }

  return (
    <>
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <input type="email" name="email" placeholder="Enter Email" required />

        <input type="password" name="password" placeholder="Enter Password" required />

        <button type="submit">Login</button>
      </form>
      
    </>
  );
}
export default Login