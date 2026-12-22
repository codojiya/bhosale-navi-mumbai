import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { AwardGallery } from "@/components/AwardGallery";
import { JsonLd } from "@/components/JsonLd";

export const metadata = buildMetadata({
  title: "Awards & Recognition",
  description:
    "Verified awards received by Bhosale Patekar Group, including Lokmat Corporate Excellence Awards 2018, BCN Corporate Excellence Award 2022, and BLL Tribute to Excellence.",
  path: "/awards",
});

export default function AwardsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Awards & Recognition", path: "/awards" },
        ])}
      />

      <AwardGallery />
    </>
  );
}
