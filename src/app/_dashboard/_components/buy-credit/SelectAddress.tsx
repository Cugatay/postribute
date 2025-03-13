import { apiReact } from "@/trpc/react";
import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import AddressForm from "./AddressForm";
import { type IAddress } from ".";
import { cn } from "@/lib/utils";

interface IProps {
  createNewAddress: boolean;
  setCreateNewAddress: (b: boolean) => void;
  newAddress: IAddress;
  setNewAddress: (a: IAddress | ((_a: IAddress) => IAddress)) => void;
  selectedAddress: string | null;
  setSelectedAddress: (s: string) => void;
}

export default function SelectAddress({
  createNewAddress,
  setCreateNewAddress,
  newAddress,
  setNewAddress,
  selectedAddress,
  setSelectedAddress,
}: IProps) {
  const { data: addresses /* , isLoading */ } =
    apiReact.user.getAddresses.useQuery();

  useEffect(() => {
    if (!addresses) return;

    if (addresses.length === 0) {
      setCreateNewAddress(true);
    }
  }, [addresses, setCreateNewAddress]);

  if (!addresses) {
    return "Loading...";
  }

  return (
    <>
      {!createNewAddress ? (
        <div className="w-full space-y-2">
          {addresses.map((a) => (
            <button
              onClick={() => setSelectedAddress(a.id)}
              key={a.id}
              className="relative w-full rounded-lg border p-3"
            >
              <p className="text-lg font-semibold">{a.addressName}</p>
              <p className="text-muted-foreground mt-2 text-sm">{a.address}</p>

              <div
                className={cn(
                  "absolute right-2 top-2 h-4 w-4 rounded-full border-2 p-0.5 transition-colors",
                  selectedAddress === a.id && "border-primary",
                )}
              >
                <div
                  className={cn(
                    "bg-primary h-full w-full rounded-full transition-all",
                    selectedAddress !== a.id && "scale-0",
                  )}
                ></div>
              </div>
            </button>
          ))}
          <button
            onClick={() => setCreateNewAddress(true)}
            className="flex w-full items-center justify-center rounded-lg border py-2 transition-colors hover:bg-gray-100"
          >
            <Plus className="h-4 w-4" />
            <span className="ml-1 text-sm font-semibold">Create new</span>
          </button>
        </div>
      ) : (
        <AddressForm
          address={newAddress}
          setAddress={setNewAddress}
          setSelectedAddress={setSelectedAddress}
        // refetch={refetch}
        />
      )}
    </>
  );
}
