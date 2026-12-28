"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { CategoryTreePanel } from "@/components/admin/CategoryTreePanel";
import { buildTree } from "@/lib/catalog";
import { CategoryNode, CategoryRow } from "@/lib/types";

export default function AdminCategoriesPage() {
  const [tree, setTree] = useState<CategoryNode[]>([]);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    const supabase = createClient();
    const { data } = await supabase.rpc("get_category_tree");
    setTree(buildTree((data as CategoryRow[]) ?? []));
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Delete "${name}" and ALL its subcategories and products? This cannot be undone.`)) return;
    setDeleting(id);
    const supabase = createClient();
    await supabase.from("categories").delete().eq("id", id);
    await load();
    setDeleting(null);
  }

  return (
    <div>
      <AdminPageHeader title="Categories" newHref="/admin/categories/new" newLabel="Add category" />
      <p className="text-sm text-graphite/50 mb-6">
        Click the chevron to expand a node. Hover any row to see edit, add child, and delete actions.
      </p>
      {loading
        ? <p className="text-sm text-graphite/50">Loading…</p>
        : <CategoryTreePanel tree={tree} onDelete={handleDelete} deleting={deleting} />
      }
    </div>
  );
}
