import { notFound } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { ProductForm } from "@/components/admin/ProductForm";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { DbProduct, DbSpecGroup, DbSpecRow, DbProductImage } from "@/lib/supabase/db-types";
import { buildTree } from "@/lib/catalog";
import { CategoryRow } from "@/lib/types";

export default async function EditProductPage({ params }: { params: { id: string } }) {
  const supabase = createServerSupabaseClient();
  const [{ data: prod }, { data: treeRows }] = await Promise.all([
    supabase.from("products").select("*").eq("id", params.id).single(),
    supabase.rpc("get_category_tree"),
  ]);
  if (!prod) notFound();

  const p = prod as DbProduct;
  const tree = buildTree((treeRows as CategoryRow[]) ?? []);

  const { data: groups } = await supabase.from("spec_groups").select("*").eq("product_id", p.id).order("sort_order");
  const groupIds = ((groups as DbSpecGroup[]) ?? []).map(g => g.id);
  const { data: rows } = groupIds.length > 0
    ? await supabase.from("spec_rows").select("*").in("spec_group_id", groupIds).order("sort_order")
    : { data: [] };
  const [{ data: imgs }, { data: rels }, { data: allProds }] = await Promise.all([
    supabase.from("product_images").select("*").eq("product_id", p.id).order("sort_order"),
    supabase.from("related_products").select("related_product_id").eq("product_id", p.id).order("sort_order"),
    supabase.from("products").select("id, name").neq("id", p.id).order("name"),
  ]);

  return (
    <div>
      <AdminPageHeader title={`Edit: ${p.name}`} />
      <ProductForm
        existing={p}
        existingGroups={(groups as DbSpecGroup[]) ?? []}
        existingRows={(rows as DbSpecRow[]) ?? []}
        existingImages={(imgs as DbProductImage[]) ?? []}
        tree={tree}
        allProducts={(allProds as { id: string; name: string }[]) ?? []}
        existingRelated={((rels as { related_product_id: string }[]) ?? []).map(r => r.related_product_id)}
      />
    </div>
  );
}
