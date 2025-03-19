import Link from "next/link";

interface ButtonProps {
    label: string;
    href: string;
    primary: boolean;
}

const Button = ({ label, href, primary }: ButtonProps) => {
    return (
        <Link href={href} className={`btn bg-default min-w-32 max-w-32 min-h-10 max-h-10 ${primary ? 'bg-primary text-default hover:bg-primary hover:text-default/80' : 'border-primary hover:border-primary'}`}>
            {label}
        </Link>
    );
}

export default Button;