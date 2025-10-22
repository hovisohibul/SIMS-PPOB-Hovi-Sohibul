"use client";
import { showMessage } from "@/components/ui/alert/message";
import AuthContainer from "@/components/ui/container/AuthContainer";
import InputText from "@/components/ui/form/InputText";
import { usePostRegistration } from "@/data/auth";
import { regexAlphabets, regexEmail } from "@/utils/regex";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { FiEye, FiEyeOff } from "react-icons/fi";

export default function SignUp() {
  const {
    register,
    setValue,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<IRegister>();

  const { push } = useRouter();

  const [isOpen, setIsOpen] = useState<boolean>(false);

  const { postData, isSuccess, error } = usePostRegistration();

  const onSubmit: SubmitHandler<IRegister> = (data) => {
    let isError;

    const requireField: (keyof IRegister)[] = [
      "email",
      "first_name",
      "last_name",
      "password",
    ];

    requireField.forEach((value) => {
      if (!data[value]) {
        setError(value, {
          type: "custom",
          message: `
                        ${
                          value === "email"
                            ? regexEmail.msg
                            : value === "first_name" || value === "last_name"
                              ? regexAlphabets.msg
                              : `${value} kosong`
                        }
                    `,
        });
        isError = true;
      }
    });

    if (isError) return;

    postData(data);
  };

  useEffect(() => {
    if (isSuccess) {
      setInterval(() => {
        push("/login");
      }, 3000);
    }
  }, [isSuccess]);

  useEffect(() => {
    if (error) {
      showMessage(error?.response?.data?.message, "error");
    }
  }, [error]);

  return (
    <AuthContainer
      handleSubmit={handleSubmit(onSubmit)}
      title="Lengkapi data untuk membuat akun"
      textSubmit="Register"
      textContent={
        <p className="text-[14px] text-neutral-500">
          belum punya akun? login{" "}
          <span
            className="font-semibold text-red-500 cursor-pointer"
            onClick={() => push("/login")}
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
        field="first_name"
        placeholder="Masukan Nama Depan"
        register={register}
        setValue={setValue}
        regex={regexAlphabets.regex}
        isError={errors?.first_name?.message}
        errorMsg={regexAlphabets.msg}
      />
      <InputText
        field="last_name"
        placeholder="Masukan Nama Belakang"
        register={register}
        setValue={setValue}
        regex={regexAlphabets.regex}
        isError={errors?.last_name?.message}
        errorMsg={regexAlphabets.msg}
      />
      <InputText
        field="password"
        placeholder="Masukan Password"
        register={register}
        setValue={setValue}
        type={isOpen ? "text" : "password"}
        isError={errors?.password?.message}
        isPassword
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
