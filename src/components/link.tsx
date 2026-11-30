"use client";
import NextLink from "next/link";
import type { ComponentProps } from "react";

type Props = Omit<ComponentProps<typeof NextLink>, "href"> & { to: string };

/** Keeps the original `to=` API so pages read the same as the design import. */
export function Link({ to, ...rest }: Props) {
  return <NextLink href={to} {...rest} />;
}
