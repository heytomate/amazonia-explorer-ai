import { getProfile } from "../../../lib/account-data";
import { signOut } from "../../actions";
import { LoadError, Title } from "../parts";
import { ProfileForm } from "./profile-form";

export default async function ProfilePage() {
  const profile = await getProfile("/dashboard/profile");
  return <>
    <Title>Mi perfil</Title>
    {profile.error ? <LoadError/> : <ProfileForm displayName={profile.displayName}/>}
    <dl className="mt-8 max-w-md border-t border-border pt-4"><dt className="eyebrow text-muted-foreground">Correo de la cuenta</dt><dd className="break-all">{profile.email}</dd></dl>
    <form action={signOut} className="mt-6"><button type="submit" className="min-h-12 border border-border bg-surface px-4 font-semibold">Cerrar sesión</button></form>
  </>;
}
