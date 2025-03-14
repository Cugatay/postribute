"use client";

import {
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useMemo, useState } from "react";
import { Dialog } from "@radix-ui/react-dialog";
import useUIStore from "@/stores/ui.store";
import BudgetLimit from "@/components/BudgetLimit";
import SelectAddress from "./SelectAddress";
import { z } from "zod";
import validator from "validator";
import { apiReact } from "@/trpc/react";
import { Construction } from "lucide-react";

const AddressSchema = z.object({
  addressName: z.string().min(1),
  userName: z.string().min(1),
  phone: z
    .string()
    .refine((val) => validator.isMobilePhone(val.replaceAll(" ", ""))),
  address: z.string().min(1),
});

export type IAddress = z.infer<typeof AddressSchema>;

export default function BuyCredit() {
  const { isBuyCreditModalOpen, setIsBuyCreditModalOpen } = useUIStore();
  const { mutateAsync: createAddressMutation } =
    apiReact.user.createAddress.useMutation();

  const [createNewAddress, setCreateNewAddress] = useState(false);
  const [newAddress, setNewAddress] = useState<IAddress>({
    addressName: "",
    userName: "",
    phone: "",
    address: "",
  });
  const [selectedAddress, setSelectedAddress] = useState<string | null>(null);

  const [step, setStep] = useState(1);
  const [budgetValue, setBudgetValue] = useState("20");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const isButtonValid = useMemo(
    () =>
      step === 1
        ? parseInt(budgetValue) > 1
        : step === 2
          ? createNewAddress
            ? AddressSchema.safeParse(newAddress).success === true
            : !!selectedAddress
          : false,
    [budgetValue, newAddress, step, createNewAddress, selectedAddress],
  );

  return (
    <Dialog
      open={isBuyCreditModalOpen}
      onOpenChange={(v) => setIsBuyCreditModalOpen(v)}
    >
      <DialogContent className="outline-none sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-center text-xl">
            {step === 1
              ? "Choose Credit Amount"
              : step === 2
                ? createNewAddress
                  ? "Create New Address"
                  : "Choose Address"
                : "Payment"}
          </DialogTitle>
        </DialogHeader>
        <div>
          <div className="">
            {step === 1 ? (
              <BudgetLimit
                budgetValue={budgetValue}
                setBudgetValue={setBudgetValue}
              />
            ) : step === 2 ? (
              <SelectAddress
                createNewAddress={createNewAddress}
                setCreateNewAddress={setCreateNewAddress}
                newAddress={newAddress}
                setNewAddress={setNewAddress}
                selectedAddress={selectedAddress}
                setSelectedAddress={setSelectedAddress}
              />
            ) : (
              <div className="flex flex-col items-center">
                <Construction className="text-primary h-16 w-16" />
                <div className="mt-2 text-center text-lg font-medium text-red-500">
                  Our payment system is under maintenance for now.
                </div>
              </div>
            )}

            <div className="mb-2 mt-4 text-center font-medium text-red-500">
              {error}
            </div>
          </div>

          <DialogFooter className="mt-6">
            <Button
              disabled={isLoading || !isButtonValid}
              className="h-10 w-full border transition-all duration-300 disabled:opacity-50"
              type="submit"
              onClick={async (e) => {
                e.preventDefault();

                setIsLoading(true);
                setError("");

                if (step === 2 && createNewAddress) {
                  const new_address = await createAddressMutation({
                    ...newAddress,
                  });

                  setSelectedAddress(new_address.id);
                }

                setStep((s) => s + 1);
                setIsLoading(false);
              }}
            >
              {/* {step === 4 ? "Complete" : "Next"} */}
              {step === 2 && createNewAddress
                ? "Create"
                : step === 3
                  ? "Complete"
                  : "Next"}
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
}
