'use client';

import { ChangeEvent, useRef, useState } from 'react';

export function useUploadImage() {
  const [photo, setPhoto] = useState<File | null>(null);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const inputFileRef = useRef<HTMLInputElement>(null);

  const selectImage = (event: ChangeEvent<HTMLInputElement>) => {
    event.stopPropagation();
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageSrc(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
      setPhoto(selectedFile);
    }
  };

  const removeImage = () => {
    setPhoto(null);
    setImageSrc(null);
  };

  const uploadImage = (event: React.MouseEvent<HTMLButtonElement, MouseEvent> | any) => {
    event.stopPropagation();
    if (inputFileRef.current) {
      inputFileRef.current.click();
    }
  };

  const inputSelector = (
    <input
      accept="image/*"
      type="file"
      hidden={true}
      style={{ display: 'none' }}
      ref={inputFileRef}
      onChange={selectImage}
    />
  );

  return {
    photo,
    removeImage,
    uploadImage,
    imageSrc,
    inputSelector,
  };
}
