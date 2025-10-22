"use client";
import { showMessage } from "@/components/ui/alert/message";
import Button from "@/components/ui/button/Button";
import FormContainer from "@/components/ui/container/FormContainer";
import InputText from "@/components/ui/form/InputText";
import ProfileSaldo from "@/components/ui/saldo-card/ProfileSaldo";
import { usePayTransaction } from "@/data/transaction";
import { IRootState } from "@/store";
import { cn } from "@/utils/hooks";
import React, { Suspense, useEffect } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { useSelector } from "react-redux";

export default function Service({ slug }: { slug: string }) {
  const { amount, name, icon } = useSelector(
    (state: IRootState) => state.serviceSlice,
  );

  const { register, setValue, handleSubmit } = useForm<{
    service_code: string;
    amount?: number;
  }>();

  const { postPay, error } = usePayTransaction();

  const onSubmit: SubmitHandler<{
    service_code: string;
    amount?: number;
  }> = () => {
    const payload = {
      service_code: slug,
    };
    postPay(payload);
  };

  useEffect(() => {
    if (amount) {
      setValue("amount", amount);
    }
  }, [amount, setValue]);

  useEffect(() => {
    if (error) {
      showMessage(error?.response?.data?.message, "error");
    }
  }, [error]);

  return (
    <div className="w-full flex flex-col gap-6">
      <ProfileSaldo />
      <FormContainer
        handleSubmit={handleSubmit(onSubmit)}
        subtitle="Pembayaran"
        isTitleImage
        image={icon}
        title={name as string}
        formContent={
          <Suspense>
            <InputText
              field="amount"
              register={register}
              setValue={setValue}
              type="number"
              placeholder="Masukan nominal top up"
              disable
            />
            <Button
              className={cn(
                "py-2 w-full rounded-lg text-center bg-red-500 text-white",
              )}
              type="submit"
            >
              Bayar
            </Button>
          </Suspense>
        }
      />
    </div>
  );
}
