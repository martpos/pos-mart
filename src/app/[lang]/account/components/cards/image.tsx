"use client";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  Card,
  CardContent,
  Skeleton,
} from "@/components";
import { useAccount, useDictionary } from "@/contexts";
import { Upload } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function ImageAccount() {
  const { account, uploadImageAccount } = useAccount();
  const { dict } = useDictionary();
  const { choose_avatar, description, upload_photo } =
    dict.page.account.cards.image;

  return (
    <Card className="shadow-none ">
      <CardContent>
        <div className="flex items-center pt-5 sm:items-start max-sm:flex-col max-sm:gap-2 gap-5">
          <Dialog>
            <DialogTrigger>
              <Avatar className={`h-32 w-32 max-sm:h-48 max-sm:w-48`}>
                <AvatarImage src={account?.image?.url!} alt="@martpos" />
                <AvatarFallback></AvatarFallback>
              </Avatar>
            </DialogTrigger>
            <DialogContent className="rounded-lg w-11/12">
              <DialogHeader>
                <DialogTitle className="text-center">
                  {account?.name + " " + account?.last_name}
                </DialogTitle>
              </DialogHeader>
              <Avatar className={`h-full w-full rounded-lg`}>
                <AvatarImage
                  onDoubleClick={uploadImageAccount}
                  src={account?.image?.url!}
                  alt="@martpos"
                />
                <AvatarFallback></AvatarFallback>
              </Avatar>
            </DialogContent>
          </Dialog>
          <div className="flex flex-col max-sm:w-full justify-start max-sm:items-center gap-2">
            {account ? (
              <span className="text-2xl max-sm:text-center font-bold">
                {account?.name + " " + account?.last_name}
              </span>
            ) : (
              <Skeleton className="h-8 w-full" />
            )}
            <p className="text-sm text-muted-foreground max-w-[300px] max-sm:text-center">
              {description}{" "}
              <span className="text-blue-500 hover:underline underline-offset-4 cursor-pointer">
                {choose_avatar}
              </span>
            </p>
            <Button
              onClick={uploadImageAccount}
              variant="outline"
              className="flex w-fit gap-1 items-center"
            >
              <Upload className="w-4 h-4 stroke-[1.5px]" />
              {upload_photo}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
