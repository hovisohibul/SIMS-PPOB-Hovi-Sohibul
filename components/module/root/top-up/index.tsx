"use client";
import { showMessage } from "@/components/ui/alert/message";
import Button from "@/components/ui/button/Button";
import FormContainer from "@/components/ui/container/FormContainer";
import InputText from "@/components/ui/form/InputText";
import ProfileSaldo from "@/components/ui/saldo-card/ProfileSaldo";
import { balanceItem } from "@/content";
import { usePostTopUp } from "@/data/balance";
import { cn } from "@/utils/hooks";
import React, { Suspense, useEffect } from "react";
import { SubmitHandler, useForm } from "react-hook-form";

export default function TopUp() {
  const { register, setValue, handleSubmit, watch, reset } =
    useForm<IFormBalance>();

  const { postTopUp, error, isSuccess } = usePostTopUp();

  const onSubmit: SubmitHandler<IFormBalance> = (data) => {
    const payload = {
      ...data,
      top_up_amount: Number(data.top_up_amount),
    };

    postTopUp(payload);
  };

  useEffect(() => {
    if (error) {
      showMessage(error?.response?.data?.message, "error");
    }
  }, [error]);

  useEffect(() => {
    if (isSuccess) {
      reset();
    }
  }, [isSuccess, reset]);

  return (
    <div className="w-full flex flex-col gap-6">
      <ProfileSaldo />
      <FormContainer
        handleSubmit={handleSubmit(onSubmit)}
        subtitle="Silahkan masukan"
        title="Nominal Top Up"
        formContent={
          <Suspense>
            <InputText
              field="top_up_amount"
              register={register}
              setValue={setValue}
              type="number"
              placeholder="Masukan nominal top up"
            />
            <Button
              disabled={!watch("top_up_amount")}
              className={cn(
                "py-2 w-full rounded-lg text-center bg-red-500 text-white",
                {
                  "bg-neutral-500 cursor-not-allowed": !watch("top_up_amount"),
                },
              )}
              type="submit"
            >
              Top Up
            </Button>
          </Suspense>
        }
        isSide
        sideContent={
          <>
            {balanceItem.map((item, idx) => (
              <div
                key={idx}
                className="cursor-pointer flex items-center justify-center p-1 rounded-lg text-[14px] border"
                onClick={() => setValue("top_up_amount", item.value)}
              >
                Rp {item.title}
              </div>
            ))}
          </>
        }
      />
    </div>
  );
}
