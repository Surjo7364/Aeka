import axios from "../services/api";

export default function Signup() {
  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target.value));
    await axios.post("/auth/signup", data);
    alert("Signup successful");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="username" type="text" placeholder="Username" />
      <input name="email" type="email" placeholder="Email" />
      <input name="password" type="password" placeholder="Password" />
      <button>Signup</button>
    </form>
  );
}
