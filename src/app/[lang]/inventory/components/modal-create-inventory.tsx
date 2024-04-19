import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
} from "@/components";
import { PackagePlus } from "lucide-react";

export function ModalCreateInventory() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="w-fit">Create New Inventory</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New Inventory</DialogTitle>
          <DialogDescription>
            A new inventory can help you store new products, have better order
            and expand your possibilities
          </DialogDescription>
        </DialogHeader>
        <form className="flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <div>
              <Label>Name</Label>
              <Input placeholder="Enter a precise and descriptive name" />
            </div>
            <div>
              <Label>Description</Label>
              <Input placeholder="Describe your inventory" />
            </div>
          </div>
          <div className="flex gap-3 w-full justify-between">
            <DialogClose asChild>
              <Button className="w-full" type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>
            <Button
              className="w-full flex items-center gap-1 cursor-not-allowed"
              type="button"
            >
              <PackagePlus className="icon" />
              <span>Create</span>
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
