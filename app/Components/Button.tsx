type ButtonProps = {
  children?: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const Button = ({ children, className, ...props }: ButtonProps) => {
  return (
    <button
      {...props}
      className={`bg-primary text-white px-5 py-3 font-semibold text-md rounded-full cursor-pointer hover:bg-primary-hover active:bg-primary-active transition-colors duration-200 ${className || ""}`}
    >
      {children || "Book Free Consultation"}
    </button>
  );
};

export default Button;