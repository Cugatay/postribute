import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCallback, useState } from "react";
import { type IAddress } from ".";

interface IProps {
  address: IAddress;
  setAddress: (a: IAddress | ((_a: IAddress) => IAddress)) => void;
  setSelectedAddress: (s: string) => void;
  // eslint-disable-next-line
  // refetch: () => Promise<any>;
}

export default function AddressForm({
  address,
  setAddress,
  setSelectedAddress,
  // refetch,
}: IProps) {
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;

      setAddress((oldAddress) => {
        const newAddress = { ...oldAddress };
        newAddress[name as keyof IAddress] = value;

        return newAddress;
      });
    },
    [setAddress],
  );

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="addressName">Address Name</Label>
        <Input
          id="addressName"
          name="addressName"
          value={address.addressName}
          onChange={handleChange}
          placeholder="Home, Office, etc."
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="userName">Full Name</Label>
          <Input
            id="userName"
            name="userName"
            value={address.userName}
            onChange={handleChange}
            placeholder="John Doe"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            value={address.phone}
            onChange={handleChange}
            placeholder="+1 (555) 123-4567"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="address">Full Address</Label>
        <Input
          id="address"
          name="address"
          value={address.address}
          onChange={handleChange}
          placeholder="123 Main St, City, State, ZIP"
          required
        />
      </div>
    </div>
  );
}
