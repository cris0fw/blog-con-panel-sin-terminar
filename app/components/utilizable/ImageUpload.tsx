"use client";
import { UploadButton } from "@/app/lib/uploadthing";
import Image from "next/image";

interface ImageUploadProps {
  onChange: (url: string) => void;
  value?: string;
}

export const ImageUpload = ({ onChange, value }: ImageUploadProps) => {
  return (
    <>
      <UploadButton
        endpoint="imageUploader"
        onClientUploadComplete={(res) => {
          console.log("Files: ", res);
          const url = res[0]?.url;

          if (url) {
            onChange(url);
          }
        }}
        onUploadError={(error: Error) => {
          alert(`ERROR! ${error.message}`);
        }}
      />

      {value ? (
        <div>
          <Image src={value} alt="Mi imagen jeje" width={400} height={200} />
        </div>
      ) : null}
    </>
  );
};
