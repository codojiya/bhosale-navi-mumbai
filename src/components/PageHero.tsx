import Link from "next/link";
import Image from "next/image";
export function PageHero({
  title,
  italicTitle,
  description,
  breadcrumbs,
  photo,
}: {
  title: string;
  italicTitle?: string;
  description?: string;
  breadcrumbs: { label: string; href?: string }[];
  photo?: string;
}) {
  return (
    <section className={"front " + (photo ? "illustrated" : "")}>
      {photo && (
        <Image
          src={"/images/editorial/" + photo + ".webp"}
          alt=""
          fill
          sizes="100vw"
          priority
        />
      )}
      <div>
        <nav aria-label="Breadcrumb">
          {breadcrumbs.map((b) =>
            b.href ? (
              <Link key={b.label} href={b.href}>
                {b.label} &nbsp; / &nbsp;{" "}
              </Link>
            ) : (
              b.label
            ),
          )}
        </nav>
        <h1>
          {title} <em>{italicTitle}</em>
        </h1>
      </div>
      <p>{description}</p>
    </section>
  );
}
