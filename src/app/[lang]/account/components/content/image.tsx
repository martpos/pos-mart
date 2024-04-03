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
import { useAccount } from "@/contexts";
import { Upload } from "lucide-react";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function ImageAccount() {
  const { account, uploadImageAccount } = useAccount();
  const [spanImage, setSpanImage] = useState(false);

  return (
    <Card className="shadow-none">
      <CardContent>
        <div className="flex items-center pt-5 sm:items-start max-sm:flex-col max-sm:gap-2 gap-5">
          <Dialog>
            <DialogTrigger>
              <Avatar className={`h-32 w-32 max-sm:h-48 max-sm:w-48`}>
                <AvatarImage
                  onClick={() => {
                    setSpanImage(!spanImage);
                  }}
                  src={account?.image?.url!}
                  alt="@martpos"
                />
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
                  onClick={() => {
                    setSpanImage(!spanImage);
                  }}
                  src={account?.image?.url!}
                  alt="@martpos"
                />
                <AvatarFallback></AvatarFallback>
              </Avatar>
            </DialogContent>
          </Dialog>
          <div className="flex flex-col justify-start max-sm:items-center gap-2">
            {account ? (
              <span className="text-2xl max-sm:text-center font-bold">
                {account?.name + " " + account?.last_name}
              </span>
            ) : (
              <Skeleton className="h-8 w-full" />
            )}
            <p className="text-sm text-muted-foreground max-w-[300px] max-sm:text-center">
              Remember that you can also choose one of our avatars!{" "}
              <span className="text-blue-500 hover:underline underline-offset-4 cursor-pointer">
                choose an avatar
              </span>
            </p>
            <Button
              onClick={uploadImageAccount}
              variant="outline"
              className="flex w-fit gap-1 items-center"
            >
              <Upload className="w-4 h-4 stroke-[1.5px]" />
              Upload photo
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
