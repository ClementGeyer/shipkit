import Link from "next/link";

interface ButtonProps {
    label: string;
    href: string;
    style: string;
}

const Button = ({ label, href, style }: ButtonProps) => {

    const buttonStyle = () => {
        if(style === "primary") {
            return 'bg-primary text-default hover:bg-primary hover:text-default/80'
        } else if(style === "outline") {
            return 'border-primary hover:border-primary'
        } else {
            return ''
        }
    }

    return (
        <Link href={href} className={`btn bg-default min-w-32 max-w-32 min-h-10 max-h-10 ${buttonStyle()}`}>
            {label}
        </Link>
    );
}

export default Button;