import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ReaderView } from "@/components/reader-view";
import { books, findBook } from "@/lib/library";
import { getSession } from "@/lib/session";

type ReaderPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return books.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({
  params,
}: ReaderPageProps): Promise<Metadata> {
  const { slug } = await params;
  const book = findBook(slug);

  if (!book) return { title: "Bacaan tidak ditemukan" };

  return {
    title: `Baca: ${book.title}`,
    description: `Ruang baca digital untuk ${book.title} oleh ${book.author}.`,
  };
}

export default async function ReaderPage({ params }: ReaderPageProps) {
  const { slug } = await params;
  const book = findBook(slug);
  if (!book) notFound();

  const session = await getSession();
  const user = session ? { name: session.name, role: session.role } : null;

  return <ReaderView book={book} user={user} />;
}
