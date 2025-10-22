import { cn } from "@/utils/hooks";
import React from "react";
import {
  UseFormClearErrors,
  UseFormRegister,
  UseFormSetValue,
} from "react-hook-form";

export default function InputText({
  title,
  withoutTitle = false,
  alternative = false,
  alternativeText,
  value,
  defaultValue,
  register,
  setValue,
  placeholder,
  field,
  type = "text",
  isRequired,
  requiredLabel = false,
  regex,
  errorMsg,
  onClick,
  onChange,
  onInput,
  isError,
  containerClass,
  clearErrors,
  readOnly = false,
  inputClass,
  disable = false,
  isPassword = false,
  passwordContent,
}: {
  title?: string;
  withoutTitle?: boolean;
  alternative?: boolean;
  value?: any;
  defaultValue?: any;
  register?: UseFormRegister<any>;
  setValue?: UseFormSetValue<any>;
  clearErrors?: UseFormClearErrors<any>;
  alternativeText?: string;
  placeholder?: string;
  field: string;
  type?: string;
  isRequired?: boolean;
  requiredLabel?: boolean;
  regex?: RegExp;
  errorMsg?: string;
  onClick?: () => void;
  onChange?: any;
  onInput?: any;
  isError?: any;
  containerClass?: string;
  readOnly?: boolean;
  inputClass?: string;
  disable?: boolean;
  isPassword?: boolean;
  passwordContent?: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-2", containerClass)}>
      {title && (
        <label
          htmlFor={field}
          className={`text-neutral-950 text-[14px] leading-5 ${withoutTitle ? "hidden" : ""}`}
        >
          {title} {requiredLabel && <span className="text-red-500">*</span>}
        </label>
      )}
      <div
        className={cn("w-full", {
          "flex items-center gap-2 border rounded-md": isPassword,
          "border-red-500": isPassword && isError,
        })}
      >
        <input
          {...(register &&
            register(field, {
              required: isRequired ? "This Field is required." : false,
              pattern: regex
                ? {
                    value: regex,
                    message: errorMsg ? errorMsg : "Value is not valid",
                  }
                : undefined,
            }))}
          id={field}
          name={field}
          type={type}
          value={value}
          defaultValue={defaultValue}
          onClick={onClick}
          onChange={
            setValue
              ? (e) => {
                  setValue(field, e.target.value);
                  if (clearErrors) clearErrors(field);
                }
              : onChange
          }
          placeholder={placeholder}
          onInput={onInput}
          readOnly={readOnly}
          disabled={disable}
          className={cn(
            "bg-white w-full py-[10px] px-3 rounded-md focus:outline-none",
            {
              "bg-neutral-100 cursor-not-allowed": disable,
              "border-red-500": isError && !isPassword,
              border: !isPassword,
            },
            inputClass,
          )}
        />
        {passwordContent && (
          <div className="flex items-center justify-center py-[10] px-1">
            {passwordContent}
          </div>
        )}
      </div>
      {isError && (
        <p className="hidden md:block text-[12px] text-red-500">*{isError}</p>
      )}
      {alternative && (
        <p className="text-[14px] leading-5 dark:text-neutral-500 text-neutral-950">
          {alternativeText}
        </p>
      )}
    </div>
  );
}
