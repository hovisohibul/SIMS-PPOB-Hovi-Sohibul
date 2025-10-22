"use client";
import TransactionContainer from "@/components/ui/container/TransactionContainer";
import ProfileSaldo from "@/components/ui/saldo-card/ProfileSaldo";
import { useAllTransaction } from "@/data/transaction";
import React, { useState } from "react";
import CardTransaction from "./component/CardTransaction";

export default function Transaction() {
  const [limit, setLimit] = useState<number>(5);
  const { transactionItems, isLoading } = useAllTransaction({
    limit,
    offset: 0,
  });

  const handleMore = () => {
    setLimit((prev) => (prev += 5));
  };
  console.log(transactionItems, "Check");
  return (
    <div className="flex flex-col gap-4">
      <ProfileSaldo />
      <div className="flex justify-center">
        <TransactionContainer
          title="Semua Transaksi"
          handleClick={handleMore}
          isFetch={isLoading}
          content={
            <>
              {transactionItems?.map((item, idx) => (
                <CardTransaction
                  key={idx}
                  description={item?.description}
                  amount={item?.total_amount}
                  date={item?.created_on}
                />
              ))}
            </>
          }
        />
      </div>
    </div>
  );
}
