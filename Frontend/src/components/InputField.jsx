
import React from 'react';

const InputField = ({ label, type = 'text', value, onChange, placeholder, id, name }) => {
  return (
    <div className="relative">
      <input
        type={type}
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm peer"
      />
      <label
        htmlFor={id}
        className={`absolute left-3 -top-2.5 bg-white px-1 text-sm text-gray-500 transition-all peer-placeholder-shown:top-2 peer-placeholder-shown:text-base peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-purple-600 ${
          value ? '-top-2.5 text-sm text-purple-600' : ''
        }`}
      >
        {label}
      </label>
    </div>
  );
};

export default InputField;