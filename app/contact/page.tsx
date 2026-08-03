
import Breadcrumb from '../component/Breadcrumb';
import Contact from './Contact';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  alternates: {
    canonical: "/contact",
  },
};

export default function page() {
  return (
    <div>
      <Breadcrumb title="Contact Us" path="/contact"/>
      <Contact   />
    </div>
  );
}
