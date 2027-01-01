import { redirect } from "react-router";

export function loader({ request }: { request: Request }) {
  return redirect("/cphi-frankfurt-tour-packages" + new URL(request.url).search, 301);
}
