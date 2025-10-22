"use client";
import React, { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import FormAccount from "./component/FormAccount";
import { useProfile } from "@/data/auth";
import { regexAlphabets } from "@/utils/regex";
import { useUpdateProfiles } from "@/data/profile";
import { showMessage } from "@/components/ui/alert/message";

export default function Account() {
  const {
    register,
    setValue,
    watch,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<IUser>();

  const { profileItems } = useProfile();

  const { updateProfile, error } = useUpdateProfiles();

  const [isEdit, setIsEdit] = useState<boolean>(false);

  useEffect(() => {
    if (profileItems) {
      setValue("email", profileItems.email);
      setValue("first_name", profileItems.first_name);
      setValue("last_name", profileItems.last_name);
      setValue("profile_image", profileItems.profile_image);
    }
  }, [profileItems]);

  const onSubmit: SubmitHandler<IUser> = (data) => {
    let isError;

    const requiredField: (keyof IUser)[] = ["first_name", "last_name"];

    requiredField.forEach((value) => {
      if (!data[value]) {
        setError(value, {
          type: "custom",
          message: regexAlphabets.msg,
        });
        isError = true;
      }
    });

    if (isError) return;

    const payload = {
      first_name: data.first_name,
      last_name: data.last_name,
    };
    updateProfile(payload);
    setIsEdit(false);
  };

  useEffect(() => {
    if (error) {
      showMessage(error?.response?.data?.message, "error");
    }
  }, [error]);

  return (
    <>
      <FormAccount
        handleSubmit={handleSubmit(onSubmit)}
        register={register}
        setValue={setValue}
        watch={watch}
        firstName={profileItems?.first_name}
        lastName={profileItems?.last_name}
        isEdit={isEdit}
        error={errors}
        setIsEdit={setIsEdit}
      />
    </>
  );
}
