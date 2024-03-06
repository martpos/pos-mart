import { ButtonLoader } from "@/components/ButtonLoader";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ACashRegisters, useCashRegisters } from "@/hooks/use-cashRegisters";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

interface Props {
  cashRegister: ACashRegisters | undefined;
  RefreshCashRegister: () => void;
}

export function CardEdit({ cashRegister, RefreshCashRegister }: Props) {
  const { register, handleSubmit, setValue } = useForm();
  const { RefreshCashRegisters } = useCashRegisters();
  const { push } = useRouter();
  const {
    UpdateCashRegisters,
    updatingCashRegister,
    DeleteCashRegisters,
    deletingCashRegister,
  } = useCashRegisters();
  const { cash_registers_id }: any = useParams();

  useEffect(() => {
    setValue("name", cashRegister?.box?.name);
    setValue("code", cashRegister?.box?.code);
  }, [cashRegister, setValue]);

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-black tracking-tighter">
            Edit Cash Register
          </CardTitle>
          <CardDescription>
            Edit the information of this cash register
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handleSubmit(async (data) => {
              await UpdateCashRegisters({
                cash_registers_id: cashRegister?.box.id!,
                name: data.name,
                code: data.code,
              });
              RefreshCashRegister();
            })}
            className="flex flex-col gap-3"
          >
            <div className="w-full">
              <Label>Name</Label>
              <Input
                placeholder="Example box 1"
                className="w-full"
                {...register("name", {
                  required: true,
                })}
              />
            </div>
            <div className="w-full">
              <Label>Code</Label>
              <Input
                placeholder="1414"
                className="w-full"
                type="number"
                {...register("code", {
                  required: true,
                })}
              />
            </div>
            <div className="w-full flex justify-end">
              <ButtonLoader
                variant="secondary"
                baseText="Save changes"
                isLoading={updatingCashRegister}
                loadingText="Saving changes"
              />
            </div>
          </form>
        </CardContent>
      </Card>
      <Card className="border-red-500">
        <CardHeader>
          <CardTitle className="text-3xl font-black tracking-tighter capitalize">
            Delete Cash Register
          </CardTitle>
          <CardDescription>
            This action is permanent by deleting this cash register you will
            lose the data of the sales made within this cash register, continue
            with caution
          </CardDescription>
        </CardHeader>
        <CardFooter>
          <div className="w-full flex items-center justify-end">
            <ButtonLoader
              onClick={() => {
                if (cashRegister === undefined) return;
                DeleteCashRegisters(cash_registers_id);
                RefreshCashRegisters();
                push("/cash_registers");
              }}
              variant="destructive"
              baseText="Delete This Cash Register"
              loadingText="Deleting"
              isLoading={deletingCashRegister}
            />
          </div>
        </CardFooter>
      </Card>
    </>
  );
}
