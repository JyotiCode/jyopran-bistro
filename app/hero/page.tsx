import React from 'react';
import Breadcrumb from '../component/Breadcrumb';
import Hero from './Hero';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hero",
  alternates: {
    canonical: "/hero",
  },
};

export default function page() {
  return (
    <>
    <Breadcrumb title='' path="hero"/>
    <Hero/>
    </>
  );
}
