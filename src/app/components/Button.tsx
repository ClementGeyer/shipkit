import Link from "next/link";

interface ButtonProps {
    label: string;
    href: string;
  }

const Button = ({ label, href }: ButtonProps) => {
    return (
        <Link href={href} className="btn text-gray-300 hover:text-white hover:bg-primary px-3 py-2">
            {label}
        </Link>
    );
}

export default Button;