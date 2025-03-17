/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { useImageCrop } from '@/hooks';
import { Minus, Plus } from 'lucide-react';
import { Dispatch, SetStateAction, useEffect } from 'react';
import Cropper from 'react-easy-crop';

interface Props {
  isOpenCropImage?: boolean;
  setIsOpenCropImage?: Dispatch<SetStateAction<boolean>>;
  image: string;
  handleRemove?: () => void;
  onCroppedImage?: (croppedImage: string | null) => void;
  children?: React.ReactNode | string;
  asChild?: boolean;
  title?: string;
}

export const CropImageModal = ({
  isOpenCropImage,
  setIsOpenCropImage,
  image,
  handleRemove,
  onCroppedImage,
  children,
  asChild,
  title = 'Crop Image',
}: Props) => {
  const increaseValue = () => setZoom((prev: number) => Math.min(10, prev + 0.1));
  const decreaseValue = () => setZoom((prev: number) => Math.max(0, prev - 0.1));
  const {
    crop,
    setCrop,
    zoom,
    setZoom,
    croppedImage,
    onCropComplete,
    showCroppedImage,
    resetCrop,
  } = useImageCrop();

  useEffect(() => {
    if (!onCroppedImage) return;
    if (croppedImage) {
      onCroppedImage(croppedImage);
    } else {
      onCroppedImage(image);
    }
  }, [croppedImage]);

  useEffect(() => {
    resetCrop();
  }, [image]);

  return (
    <Dialog open={isOpenCropImage} onOpenChange={setIsOpenCropImage}>
      <DialogTrigger asChild={asChild}>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription />
        </DialogHeader>
        <div className="relative w-full overflow-hidden rounded-md h-[400px]">
          <Cropper
            image={`${image}`}
            crop={crop}
            zoom={zoom}
            aspect={4 / 4}
            onCropChange={setCrop}
            onCropComplete={onCropComplete}
            onZoomChange={setZoom}
            maxZoom={10}
          />
        </div>
        <div className="flex items-center gap-4">
          <div>
            <Button
              variant="outline"
              size="icon"
              className="size-8"
              aria-label="Decrease value"
              onClick={decreaseValue}
              disabled={zoom === 1}
              type="button"
            >
              <Minus size={16} strokeWidth={2} aria-hidden="true" />
            </Button>
          </div>
          <Slider
            value={[zoom]}
            min={1}
            max={10}
            step={0.1}
            aria-labelledby="Zoom"
            onValueChange={(z) => {
              setZoom(z[0]);
            }}
          />
          <div>
            <Button
              variant="outline"
              size="icon"
              className="size-8"
              aria-label="Increase value"
              onClick={increaseValue}
              disabled={zoom === 10}
              type="button"
            >
              <Plus size={16} strokeWidth={2} aria-hidden="true" />
            </Button>
          </div>
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button
              onClick={() => {
                if (handleRemove) {
                  handleRemove();
                }
                resetCrop();
              }}
              className="w-full"
              variant="secondary"
            >
              Remove Image
            </Button>
          </DialogClose>
          <DialogClose asChild>
            <Button
              onClick={() => {
                showCroppedImage(image!);
              }}
              className="w-full"
            >
              Crop Image
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
