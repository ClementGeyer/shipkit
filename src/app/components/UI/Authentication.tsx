import { getAuth } from "../../actions/get-auth";
import { signOut } from "../../actions/sign-out";
import Button from "./Button";

const Authentication = async () => {
    const { user } = await getAuth();

    const appNav = <>{user && <Button href="/dashboard" label="Dashboard" />}</>;

    const authNav = user ? (
        <li>
        <form action={signOut}>
            <button type="submit">Sign Out</button>
        </form>
        </li>
    ) : (
        <>
        <li>
            <Button href="/sign-up" label="Sign up" />
        </li>
        <li>
            <Button href="/sign-up" label="Sign in" />
        </li>
        </>
    );

    return (
        <nav className="p-4 flex justify-between">
          <ul className="flex gap-x-4 items-center">{appNav}</ul>
          <ul className="flex gap-x-4 items-center">{authNav}</ul>
        </nav>
    )
}

export default Authentication;