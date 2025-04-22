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
        const outline = invert ? 'bg-transparent text-white hover:bg-white hover:text-primary' : 'border-primary text-primary bg-transparent hover:border-primary hover:bg-primary/90 hover:text-white';

        if (style === "primary") return primary;
        if (style === "outline") return outline;
        return '';
    };

    return (
        <Link href={href} className={`btn rounded-md lg:min-w-48 lg:max-w-48 md:min-w-40 md:max-w-40 min-w-26 max-w-26 md:min-h-12 md:max-h-12 min-h-8 max-h-8 text-small md:text-body ${buttonStyle()}`}>
            {label}
        </Link>
    );
};

export default ButtonLink;
