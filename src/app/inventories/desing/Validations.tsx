"use client";
import { InfoBox } from "@/Patterns";
import { Validator } from "@/components/Validator";
import { BadgesInventories, PaginationInventories, WithInventories } from ".";
import { useInventories } from "@/context-mart";
import { useAccount } from "@/hooks";

export function Validations() {
  const { account } = useAccount();
  const { dataInventories } = useInventories();

  return (
    <Validator
      isValid={dataInventories !== undefined || account !== undefined}
      error={
        <InfoBox loading>
          Loading inventory, this may take a moment. please wait
        </InfoBox>
      }
    >
      <BadgesInventories />
      <PaginationInventories />
      <Validator
        isValid={dataInventories?.docs?.length !== 0}
        error={<InfoBox info>Without Inventories</InfoBox>}
      >
        <WithInventories />
      </Validator>
    </Validator>
  );
}
