import { getCroppedImg } from '@/utilities';
import { useState } from 'react';
import { Area, Point } from 'react-easy-crop';

export const useImageCrop = () => {
  const [crop, setCrop] = useState<Point>({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [croppedImage, setCroppedImage] = useState<string | null>(null);

  const onCropComplete = (croppedArea: Area, croppedAreaPixels: Area) => {
    setCroppedAreaPixels(croppedAreaPixels);
  };

  const showCroppedImage = async (imageSrc: string) => {
    try {
      if (croppedAreaPixels) {
        const cropped = await getCroppedImg(imageSrc, croppedAreaPixels, 0);
        setCroppedImage(cropped);
      }
    } catch (e) {
      console.error('Error cropping the image:', e);
    }
  };

  const resetCrop = () => {
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setCroppedAreaPixels(null);
    setCroppedImage(null);
  };

  return {
    crop,
    setCrop,
    zoom,
    setZoom,
    croppedImage,
    onCropComplete,
    showCroppedImage,
    resetCrop,
  };
};
