import React from 'react';
import Breadcrumb from '../component/Breadcrumb';
import Reservation from "./Reservation"
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "reservation",
  alternates: {
    canonical: "/reservation",
  },
};

export default function page() {
  return (
    <>
    <Breadcrumb
  title="Reservation"
  path="/reservation"
/>
    <Reservation/>
    </>
  );
}
