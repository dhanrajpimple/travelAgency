import type { Route } from "./+types/packages.$slug.details";
import { redirect } from "react-router";
import { findPackage } from "~/data/packages";

export function loader({ params, request }: Route.LoaderArgs) {
  const slug = params.slug.toLowerCase();
  const pkg = findPackage(slug) ?? findPackage(`${slug}-tour-packages`);
  if (!pkg) throw new Response("Package not found", { status: 404 });
  return redirect(`/packages/${pkg.slug}${new URL(request.url).search}`, 301);
}
