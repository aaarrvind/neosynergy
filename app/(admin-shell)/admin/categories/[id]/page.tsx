import { notFound } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { CategoryForm } from "@/components/admin/CategoryForm";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { DbCategory } from "@/lib/supabase/db-types";
import { buildTree } from "@/lib/catalog";
import { CategoryRow } from "@/lib/types";

export default async function EditCategoryPage({
  params,
}: {
  params: { id: string };
}) {
  const supabase = createServerSupabaseClient();
  const [{ data: cat }, { data: treeRows }] = await Promise.all([
    supabase.from("categories").select("*").eq("id", params.id).single(),
    supabase.rpc("get_category_tree"),
  ]);
  if (!cat) notFound();

  const tree = buildTree((treeRows as CategoryRow[]) ?? []);

  return (
    <div>
      <AdminPageHeader title={`Edit: ${(cat as DbCategory).name}`} />
      <CategoryForm existing={cat as DbCategory} tree={tree} />
    </div>
  );
}
