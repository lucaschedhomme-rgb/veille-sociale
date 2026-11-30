import { Redirect } from 'expo-router';

/** Toute adresse inconnue renvoie vers le fil (utile pour l'aperçu web hébergé). */
export default function NotFound() {
  return <Redirect href="/" />;
}
