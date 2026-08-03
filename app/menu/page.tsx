import React from 'react';
import Breadcrumb from '../component/Breadcrumb';
import Menu from "./Menu"
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Menu",
  alternates: {
    canonical: "/menu",
  },
};

export default function page() {
  
  return (
    <>
    <Breadcrumb title='Our Menu' path="menu"/>
    <Menu/>
    </>
  );
}
