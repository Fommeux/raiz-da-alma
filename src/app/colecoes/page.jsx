import { Suspense } from "react";
import ListaColecoes from "@/components/ListaColecoes";

export const metadata = {
  title: "Coleções",
  description: "Colares, pulseiras, brincos, anéis e conjuntos feitos à mão com pedras naturais.",
};

export default function PaginaColecoes() {
  return (
    <Suspense>
      <ListaColecoes />
    </Suspense>
  );
}
