import React from 'react';
import Breadcrumb from '../component/Breadcrumb';
import Gallery from './Gallery';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery",
  alternates: {
    canonical: "/gallery",
  },
};

export default function page() {
  return (
    <>
    <Breadcrumb title='Our gallery' path="/gallery"/>
    <Gallery/>
    </>
  );
}
