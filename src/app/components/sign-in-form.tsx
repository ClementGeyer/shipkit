import { signIn } from "../actions/sign-in";
import Button from "./UI/Button";

const SignInForm = () => {
  return (
    <div className="flex justify-center">
      <form
        action={signIn}
        className="p-4 flex flex-col gap-y-2 items-center"
      >
        <label className="input input-bordered flex items-center gap-2 pr-0 rounded-lg w-96">
          <input type="text" className="grow" placeholder="Enter your e-mail" />
        </label>
        <label className="input input-bordered flex items-center gap-2 pr-0 rounded-lg w-96">
          <input type="text" className="grow" placeholder="Enter your password" />
        </label>
        <Button label="Log in" href="/" />
      </form>
    </div>
  );
};

export { SignInForm };
