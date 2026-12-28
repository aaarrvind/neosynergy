import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { ProductForm } from "@/components/admin/ProductForm";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { buildTree } from "@/lib/catalog";
import { CategoryRow } from "@/lib/types";

export default async function NewProductPage() {
  const supabase = createServerSupabaseClient();
  const [{ data }, { data: allProds }] = await Promise.all([
    supabase.rpc("get_category_tree"),
    supabase.from("products").select("id, name").order("name"),
  ]);
  const tree = buildTree((data as CategoryRow[]) ?? []);
  return (
    <div>
      <AdminPageHeader title="New product" />
      <ProductForm
        tree={tree}
        allProducts={(allProds as { id: string; name: string }[]) ?? []}
      />
    </div>
  );
}
