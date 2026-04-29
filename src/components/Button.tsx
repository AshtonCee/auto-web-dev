import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'blue' | 'gray';
  fullWidth?: boolean;
}

export const Button = ({ 
  children, 
  variant = 'blue', 
  fullWidth = false,
  className = '',
  ...props 
}: ButtonProps) => {
  const baseStyles = "cursor-pointer active:scale-[0.98] transition-all text-white text-[15px] font-medium tracking-wide flex items-center justify-center rounded-full py-3.5";
  
  const variants = {
    blue: "bg-[#21527B] hover:bg-[#1A4161] shadow-lg hover:shadow-xl",
    gray: "bg-[#37373A] hover:bg-[#4A4A4D]"
  };

  const widthStyle = fullWidth ? "w-full" : "flex-1";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${widthStyle} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
