"use client";

import React from "react";
import { auth, provider } from "@/lib/firebase";
import { signInWithPopup, signOut, GithubAuthProvider } from "firebase/auth";
import { useAuthState } from "react-firebase-hooks/auth";
import Button from "@/component/Button";

const Login: React.FC = () => {
  const [user] = useAuthState(auth);

  const handleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);

      // Get GitHub access token
      const credential = GithubAuthProvider.credentialFromResult(result);
      const token = credential?.accessToken;

      console.log("GitHub Access Token:", token);

      if (token) {
        localStorage.setItem("github_token", token);
      }

    } catch (err) {
      console.error("Login error:", err);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  return (
    <div className="w-full flex flex-col gap-2 items-center mt-5">
      {user ? (
        <>
          <span className="text-white font-medium text-xs py-2 px-2 truncate w-full text-center">
            {user.email}
          </span>
          <Button onClick={handleLogout} variant="solid" color="danger" className="transition duration-500 active:scale-95 cursor-pointer">
            Logout
          </Button>
        </>
      ) : (
        <Button
          onClick={handleLogin}
          variant="solid"
          color="danger"
          className="transition duration-500 active:scale-95 cursor-pointer"
        >
          Login with GitHub
        </Button>
      )}
    </div>
  );
};

export default Login;
