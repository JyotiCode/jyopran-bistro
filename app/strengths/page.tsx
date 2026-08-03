
import Breadcrumb from '../component/Breadcrumb';
import Strengths from './Strengths';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Strengths",
  alternates: {
    canonical: "/strengths",
  },
};

export default function page() {
  return (
    <>
    <Breadcrumb title='Our Strengths' path='/strengths'/>
    <Strengths/>
    </>
  );
}