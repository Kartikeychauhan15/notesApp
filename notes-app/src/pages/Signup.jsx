import { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const { signup } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  async function handleSubmit(e) {
    e.preventDefault();

    const { error } = await signup(
      form.email,
      form.password
    );

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success(
      "Check your email to verify account"
    );
  }

  return (
    <div className="min-h-screen flex justify-center items-center bg-slate-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-[400px]"
      >
        <h1 className="text-3xl font-bold mb-6">
          Signup
        </h1>

        <input
          className="border w-full p-3 mb-4 rounded"
          type="email"
          placeholder="Email"
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value,
            })
          }
        />

        <input
          className="border w-full p-3 mb-4 rounded"
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setForm({
              ...form,
              password: e.target.value,
            })
          }
        />

        <button
          className="bg-indigo-600 text-white w-full p-3 rounded"
        >
          Signup
        </button>

        <p className="mt-4 text-center">
          Already have account?
          <Link
            to="/login"
            className="text-indigo-600 ml-2"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}