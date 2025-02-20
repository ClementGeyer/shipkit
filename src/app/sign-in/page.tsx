import { SignInForm } from "../components/sign-in-form";

export default async function Page() {
    return (
      <>
        <h1 className="text-xl text-center py-8">Log in to your account</h1>
        <SignInForm />
      </>
    );
  }