import Link from "next/link";
import { getSession } from "../../lib/auth";

export async function AccountLink() {
  const { user } = await getSession();
  return <Link className="nav-link" href={user ? "/dashboard" : "/login"}>{user ? "Mi espacio" : "Ingresar"}</Link>;
}
