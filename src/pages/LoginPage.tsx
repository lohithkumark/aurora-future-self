import { GoogleAuthProvider } from "firebase/auth";
import { signInWithPopup } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";


const LoginPage = () => {
  const navigate = useNavigate();

  const login = async () => {
    const provider =
      new GoogleAuthProvider();

    await signInWithPopup(
      auth,
      provider
    );

    navigate("/onboarding");
  };

  return (
    <div className="min-h-screen bg-[#050816] text-white">
      <div className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center px-6">

        <h1 className="text-6xl font-bold">
          Aurora
        </h1>

        <p className="mt-4 text-center text-gray-400">
          Your Future Health Companion
        </p>

        <button
          onClick={login}
          className="
            mt-10
            w-full
            rounded-2xl
            bg-white
            py-4
            text-black
            font-semibold
          "
        >
          Continue with Google
        </button>

      </div>
    </div>
  );
};

export default LoginPage;