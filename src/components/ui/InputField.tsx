//import React from "react"

interface InputProps {
  label: string;
  placeholder?: string;
  value: string;
  type?: React.HTMLInputTypeAttribute;
  large?: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Input: React.FC<InputProps> = ({
  label,
  placeholder,
  value,
  type = 'text',
  large = false,
  onChange,
}) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      <label className="text-sm font-medium text-gray-700">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`
          w-full rounded-md border border-gray-300 bg-white
          text-gray-900 placeholder-gray-400
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
          transition-colors
          ${large ? 'px-4 py-3 text-base' : 'px-3 py-2 text-sm'}
        `}
      />
    </div>
  );
};

export default Input;