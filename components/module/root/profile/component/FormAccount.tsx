import Button from "@/components/ui/button/Button";
import InputText from "@/components/ui/form/InputText";
import React, { Dispatch, SetStateAction } from "react";
import {
  UseFormRegister,
  UseFormSetValue,
  UseFormWatch,
} from "react-hook-form";
import ProfileImage from "./ProfileImage";
import { regexAlphabets } from "@/utils/regex";
import { useRouter } from "next/navigation";
import { deleteCookie } from "cookies-next/client";

export default function FormAccount({
  register,
  setValue,
  handleSubmit,
  watch,
  firstName,
  lastName,
  isEdit,
  setIsEdit,
  error,
}: {
  register: UseFormRegister<any>;
  setValue: UseFormSetValue<any>;
  handleSubmit: any;
  watch: UseFormWatch<any>;
  firstName: string;
  lastName: string;
  isEdit: boolean;
  setIsEdit: Dispatch<SetStateAction<boolean>>;
  error?: any;
}) {
  const { push, refresh } = useRouter();
  return (
    <form onSubmit={handleSubmit}>
      <div className="flex flex-col items-center gap-4">
        <ProfileImage setValue={setValue} watch={watch} name="profile_image" />
        <p className="text-[18px] font-semibold">
          {firstName} {lastName}
        </p>
        <div className="flex flex-col w-[550px] max-w-full gap-4">
          <InputText
            field="email"
            title="Email"
            register={register}
            setValue={setValue}
            disable={true}
            containerClass="w-full"
          />
          <InputText
            field="first_name"
            title="Nama Depan"
            register={register}
            setValue={setValue}
            disable={!isEdit}
            regex={regexAlphabets.regex}
            isError={error?.first_name?.message}
            containerClass="w-full"
          />
          <InputText
            field="last_name"
            title="Nama Belakang"
            register={register}
            setValue={setValue}
            disable={!isEdit}
            regex={regexAlphabets.regex}
            isError={error?.last_name?.message}
            containerClass="w-full"
          />
          <div className="flex flex-col w-full gap-2">
            {isEdit ? (
              <Button
                className="py-2 w-full rounded-lg text-center bg-red-500 text-white"
                type="submit"
              >
                Simpan
              </Button>
            ) : (
              <>
                <Button
                  className="py-2 w-full rounded-lg text-center bg-white text-red-500 border border-red-500"
                  onClick={(e) => {
                    setIsEdit(!isEdit);
                    e.preventDefault();
                  }}
                  type="button"
                >
                  Edit Profile
                </Button>
                <Button
                  className="py-2 w-full rounded-lg text-center bg-red-500 text-white"
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    deleteCookie("token");
                    push("/login");
                    refresh();
                  }}
                >
                  Logout
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </form>
  );
}
