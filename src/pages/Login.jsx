import React, { useState } from "react";
import { useNavigate ,Navigate  } from "react-router-dom";
import { loginUser } from "../api/auth";
import { useAuthStore } from "../store/useAuthStore";

function Login() {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const data = await loginUser(form);

    login(data); // حفظ التوكن في Zustand
    navigate("/", { replace: true }); // 🔥 التحويل للـ Home
  } catch (err) {
    alert("Invalid credentials");
  }
};
const token = useAuthStore((state) => state.accessToken);

if (token) {
  return <Navigate to="/" />;
}


  return (
    <div className="flex justify-center items-center min-h-screen">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-96 space-y-4"
      >
        <h2 className="text-2xl font-bold text-center">Login</h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 rounded"
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 rounded"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button className="w-full bg-blue-600 text-white py-2 rounded">
          Sign In
        </button>
        <p className="text-sm text-center">
          Don’t have an account?
        <span
         onClick={() => navigate("/register")}
          className="text-blue-600 cursor-pointer ml-1"
  >
           Sign Up
         </span>
</p>

      </form>
    </div>
  );
}

export default Login;
