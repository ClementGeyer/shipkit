interface ButtonProps {
    label: string;
    onClick?: () => void;
    style: string;
    invert?: boolean;
}

const Button = ({ label, onClick, style, invert = false }: ButtonProps) => {
    const buttonStyle = () => {
        const primary = invert ? 'bg-default text-primary hover:bg-default/90' : 'bg-primary text-default hover:bg-primary/90';
        const outline = invert ? 'bg-primary text-white hover:bg-white hover:text-primary' : 'border-primary text-primary hover:border-primary hover:bg-primary/90 hover:text-white';

        if (style === "primary") return primary;
        if (style === "outline") return outline;
        return '';
    };

    return (
        <button onClick={onClick} className={`btn rounded-md min-w-48 max-w-48 min-h-18 max-h-18 ${buttonStyle()}`}>
            {label}
        </button>
    );
};

export default Button;
