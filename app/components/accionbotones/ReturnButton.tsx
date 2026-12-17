import Link from "next/link";
import React from "react";
import { BiArrowToLeft } from "react-icons/bi";

interface ReturnedButton {
  href: string;
  label: string;
}

export const ReturnButton = ({ href, label }: ReturnedButton) => {
  return (
    <button>
      <Link href={href}>
        <BiArrowToLeft /> {label}
      </Link>
    </button>
  );
};
