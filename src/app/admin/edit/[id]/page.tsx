import EditorPage from "@/app/admin/new/page";

export default function EditPostPage({ params }: { params: { id: string } }) {
  return <EditorPage postId={params.id} />;
}
