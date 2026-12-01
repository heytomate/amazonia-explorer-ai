import { getFavorites } from "../../../lib/account-data";
import { LoadError, Title } from "../parts";
import { FavoriteList } from "./favorite-list";

export default async function FavoritesPage() {
  const { favorites, error } = await getFavorites("/dashboard/favorites");
  return <><Title>Mis favoritos</Title>{error ? <LoadError/> : <FavoriteList favorites={favorites}/>}</>;
}
