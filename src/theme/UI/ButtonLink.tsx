import Link from "next/link";

interface ButtonLinkProps {
    label: string;
    href: string;
    style: string;
    invert?: boolean;
}

const ButtonLink = ({ label, href, style, invert = false }: ButtonLinkProps) => {
    const buttonStyle = () => {
        const primary = invert ? 'bg-default text-primary hover:bg-default/90' : 'bg-primary text-default hover:bg-primary/90';
        const outline = invert ? 'bg-primary text-white hover:bg-white hover:text-primary' : 'border-primary text-primary hover:border-primary hover:bg-primary/90 hover:text-white';

        if (style === "primary") return primary;
        if (style === "outline") return outline;
        return '';
    };

    return (
        <Link href={href} className={`btn rounded-md min-w-32 max-w-32 min-h-10 max-h-10 ${buttonStyle()}`}>
            {label}
        </Link>
    );
};

export default ButtonLink;
