import React from "react";
import { notFound } from "next/navigation";
import { VISA_COUNTRIES } from "../data/visaCountries";
import { getVisaCountryBySlug } from "../data/visaCountryDetails";
import VisaDetailClient from "../components/VisaDetailClient";

export function generateStaticParams() {
  return VISA_COUNTRIES.map((country) => ({
    slug: country.slug,
  }));
}

export default async function VisaCountryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = getVisaCountryBySlug(slug);

  if (!data) {
    notFound();
  }

  return <VisaDetailClient country={data.country} detail={data.detail} />;
}