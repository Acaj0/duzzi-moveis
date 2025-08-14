import { Metadata } from "next";
import { getCollection } from "@/lib/sfcc";
import { notFound } from "next/navigation";
import ProductList from "../components/product-list";

// Função de tradução para SEO
function translateCategoryName(name: string): string {
  const translations: Record<string, string> = {
    lamps: "Luminárias",
    miscellaneous: "Diversos", 
    pillows: "Almofadas",
    rugs: "Tapetes",
    seats: "Assentos",
    featured: "Destaques",
    "top-seller": "Mais Vendidos",
    shop: "Loja",
    all: "Todos",
    furniture: "Móveis",
    decor: "Decoração",
    lighting: "Iluminação",
    storage: "Armazenamento",
    tables: "Mesas",
    chairs: "Cadeiras",
    sofas: "Sofás",
    beds: "Camas",
  }

  const lowerName = name.toLowerCase()
  return translations[lowerName] || name
}

export async function generateMetadata(props: {
  params: Promise<{ collection: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  const collection = await getCollection(params.collection);

  if (!collection) return notFound();

  // Traduz o título da coleção
  const translatedTitle = translateCategoryName(collection.title);

  return {
    title: `Duzzi Móveis | ${collection.seo?.title ? translateCategoryName(collection.seo.title) : translatedTitle}`,
    description:
      collection.seo?.description ||
      collection.description ||
      `${translatedTitle} - Encontre os melhores produtos na Duzzi Móveis`,
  };
}

export default async function ShopCategory(props: {
  params: Promise<{ collection: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await props.params;

  return <ProductList collection={params.collection} />;
}