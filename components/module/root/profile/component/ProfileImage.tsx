import { showMessage } from "@/components/ui/alert/message";
import { useUpdateProfile } from "@/data/global";
import { Profile } from "@/utils/image";
import Image from "next/image";
import React, { useEffect, useRef } from "react";
import { UseFormSetValue, UseFormWatch } from "react-hook-form";
import { LuPencil } from "react-icons/lu";

export default function ProfileImage({
  setValue,
  watch,
  name,
}: {
  setValue: UseFormSetValue<any>;
  watch: UseFormWatch<any>;
  name: string;
}) {
  const inputFile = useRef<HTMLInputElement>(null);

  const { uploadPost, data, isSuccess, error } = useUpdateProfile();

  const handleUpload = (ev: React.ChangeEvent<HTMLInputElement>) => {
    const file = ev.currentTarget.files?.[0];
    file && handleChange(file);

    ev.target.value = "";
  };

  const handleChange = (file: File) => {
    const type = file.type;
    if (file) {
      const allowed = ["image/jpeg", "image/png"];
      if (!allowed.includes(type)) {
        showMessage("Salah Type File", "error");
        return;
      }

      uploadPost(file);
    }
  };

  useEffect(() => {
    if (data && isSuccess) {
      const image = data?.data?.profile_image;
      setValue(name, image);
    }
  }, [data, isSuccess, setValue]);

  useEffect(() => {
    if (error) {
      showMessage(error?.response?.data?.message, "error");
    }
  }, [error]);

  return (
    <>
      <div className="relative">
        <div className="w-[100px] h-[100px] rounded-full overflow-hidden border">
          <Image
            src={watch(name) || Profile}
            alt="avatar"
            width={400}
            height={400}
            className="size-full"
          />
        </div>
        <div
          className="w-4 h-4 flex items-center justify-center border rounded-full absolute bottom-0 right-3 cursor-pointer"
          onClick={() => inputFile.current?.click()}
        >
          <LuPencil size={15} color="black" />
          <input
            name={name}
            ref={inputFile}
            hidden
            type="file"
            onChange={handleUpload}
          />
        </div>
      </div>
    </>
  );
}
