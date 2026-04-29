import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  isTextArea?: boolean;
  rows?: number;
}

export const Input = ({ 
  label, 
  isTextArea = false, 
  rows = 7,
  className = '',
  ...props 
}: InputProps) => {
  const baseInputStyles = `bg-[#2A2A2D] text-white focus:outline-none focus:ring-2 focus:ring-[#21527B] transition-shadow w-full shadow-inner ${className}`;
  
  const labelId = props.id || props.name;

  return (
    <div className={`flex flex-col gap-2 relative group w-full`}>
      {label && (
        <label 
          htmlFor={labelId} 
          className="text-[15px] font-medium pl-1 transition-colors group-focus-within:text-white text-gray-100"
        >
          {label}
        </label>
      )}
      
      {isTextArea ? (
        <textarea
          id={labelId}
          rows={rows}
          className={`${baseInputStyles} rounded-[24px] py-5 px-6 resize-y min-h-[150px] custom-scrollbar`}
          {...(props as any)}
        />
      ) : (
        <input
          id={labelId}
          className={`${baseInputStyles} rounded-full py-3.5 px-6`}
          {...props}
        />
      )}
    </div>
  );
};
