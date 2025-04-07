import { Metadata } from "next";
import { SignUpForm } from "@/components/auth/sign-up-form";
import { AuthHeader } from "@/components/auth/auth-header";

export const metadata: Metadata = {
  title: "Sign Up - TweetAI",
  description: "Create your TweetAI account",
};

export default function SignUpPage() {
  return (
    <div className="container flex h-screen w-screen flex-col items-center justify-center">
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[400px]">
        <AuthHeader
          heading="Create an account"
          text="Enter your details to get started"
        />
        <SignUpForm />
      </div>
    </div>
  );
}