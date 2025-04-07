import { Metadata } from "next";
import { SignInForm } from "@/components/auth/sign-in-form";
import { AuthHeader } from "@/components/auth/auth-header";

export const metadata: Metadata = {
  title: "Sign In - TweetAI",
  description: "Sign in to your TweetAI account",
};

export default function SignInPage() {
  return (
    <div className="container flex h-screen w-screen flex-col items-center justify-center">
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[400px]">
        <AuthHeader
          heading="Welcome back"
          text="Sign in to your account"
        />
        <SignInForm />
      </div>
    </div>
  );
}