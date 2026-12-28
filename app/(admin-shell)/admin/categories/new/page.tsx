import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { CategoryForm } from "@/components/admin/CategoryForm";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { buildTree } from "@/lib/catalog";
import { CategoryRow } from "@/lib/types";

export default async function NewCategoryPage({
  searchParams,
}: {
  searchParams: { parent?: string };
}) {
  const supabase = createServerSupabaseClient();
  const { data } = await supabase.rpc("get_category_tree");
  const tree = buildTree((data as CategoryRow[]) ?? []);

  return (
    <div>
      <AdminPageHeader title="New category" />
      <CategoryForm tree={tree} defaultParentId={searchParams.parent ?? ""} />
    </div>
  );
}
