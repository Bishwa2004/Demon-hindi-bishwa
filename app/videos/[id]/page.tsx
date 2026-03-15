import Link from "next/link";
import { supabase } from "../../../lib/supabase";

export const dynamic = "force-dynamic";

type Video = {
  id: string;
  title: string;
  description: string | null;
  video_url: string;
};

export default async function VideoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const { data, error } = await supabase
    .from("videos")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !data) {
    return (
      <main className="min-h-screen bg-[#141414] px-6 py-10 text-white md:px-10">
        <div className="container">
          <Link href="/" className="text-red-500 hover:text-red-400">
            ← Back to home
          </Link>
          <p className="mt-8 text-zinc-300">Video not found.</p>
        </div>
      </main>
    );
  }

  const video = data as Video;

  return (
    <main className="min-h-screen bg-[#141414] text-white">
      <div className="container px-6 py-6 md:px-10">
        <Link href="/" className="text-red-500 hover:text-red-400">
          ← Back to home
        </Link>
      </div>

      <div className="container px-6 pb-16 md:px-10">
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">
          <video controls className="w-full bg-black">
            <source src={video.video_url} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        <div className="mt-8 max-w-3xl">
          <h1 className="text-4xl font-extrabold md:text-5xl">{video.title}</h1>
          <p className="mt-4 text-lg leading-8 text-zinc-300">
            {video.description || "No description available."}
          </p>
        </div>
      </div>
    </main>
  );
}
