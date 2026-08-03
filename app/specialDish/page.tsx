import React from 'react';
import Breadcrumb from '../component/Breadcrumb';
import SpecialDish from './SpecialDish';

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SpecialDish",
  alternates: {
    canonical: "/specialdish",
  },
};
export default function page() {
  return (
    <>
    <Breadcrumb title='Our Special' path='/specialdish'/>
    <SpecialDish/>
    </>
  );
}
