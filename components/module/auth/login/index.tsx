"use client";
import { showMessage } from "@/components/ui/alert/message";
import AuthContainer from "@/components/ui/container/AuthContainer";
import InputText from "@/components/ui/form/InputText";
import { usePostLogin } from "@/data/auth";
import { regexEmail } from "@/utils/regex";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { FiEye, FiEyeOff } from "react-icons/fi";

export default function LoginIndex() {
  const {
    register,
    setValue,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ILogin>();

  const { postData, isSuccess, error } = usePostLogin();

  const [isOpen, setIsOpen] = useState<boolean>(false);

  const { push } = useRouter();

  const onSubmit: SubmitHandler<ILogin> = (data) => {
    let isError;

    const requireField: (keyof ILogin)[] = ["email", "password"];

    requireField.forEach((value) => {
      if (!data[value]) {
        setError(value, {
          type: "custom",
          message: `${value === "email" ? regexEmail.msg : `${value} kosong`}`,
        });
        isError = true;
      }
    });

    if (isError) return;

    postData(data);
  };

  useEffect(() => {
    if (error) {
      showMessage(error?.response?.data?.message, "error");
    }
  }, [error]);

  useEffect(() => {
    if (isSuccess) {
      push("/");
    }
  }, [isSuccess, push]);

  return (
    <AuthContainer
      handleSubmit={handleSubmit(onSubmit)}
      title="Masuk atau buat akun untuk memulai"
      textSubmit="Masuk"
      textContent={
        <p className="text-[14px] text-neutral-500">
          belum punya akun? registrasi{" "}
          <span
            className="font-semibold text-red-500 cursor-pointer"
            onClick={() => push("/sign-up")}
          >
            di sini
          </span>
        </p>
      }
    >
      <InputText
        field="email"
        placeholder="Masukan Email"
        register={register}
        setValue={setValue}
        regex={regexEmail.regex}
        isError={errors?.email?.message}
        errorMsg={regexEmail.msg}
      />
      <InputText
        field="password"
        placeholder="Masukan Password"
        register={register}
        setValue={setValue}
        type={isOpen ? "text" : "password"}
        isPassword
        isError={errors?.password?.message}
        passwordContent={
          <>
            {isOpen ? (
              <FiEye
                className="text-neutral-400 cursor-pointer"
                onClick={() => setIsOpen(false)}
              />
            ) : (
              <FiEyeOff
                className="text-neutral-400 cursor-pointer"
                onClick={() => setIsOpen(true)}
              />
            )}
          </>
        }
      />
    </AuthContainer>
  );
}
