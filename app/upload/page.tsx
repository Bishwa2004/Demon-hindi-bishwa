import Link from "next/link";
import { supabase } from "../../lib/supabase";

export default async function Home() {
  const { data: videos } = await supabase.from("videos").select("*");

  return (
    <main
      style={{
        background: "#0f0f0f",
        color: "white",
        minHeight: "100vh",
        padding: "40px",
        fontFamily: "Arial"
      }}
    >
      <h1 style={{ fontSize: "42px", marginBottom: "10px" }}>
        My Video Platform
      </h1>

      <Link href="/upload" style={{ color: "#3ea6ff" }}>
        Upload Video
      </Link>

      <h2 style={{ marginTop: "40px", marginBottom: "20px" }}>
        Videos
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "20px"
        }}
      >
        {videos?.map((video) => (
          <Link
            key={video.id}
            href={`/videos/${video.id}`}
            style={{ textDecoration: "none", color: "white" }}
          >
            <div
              style={{
                background: "#1a1a1a",
                borderRadius: "12px",
                padding: "10px"
              }}
            >
              <video
                src={video.video_url}
                style={{ width: "100%", borderRadius: "8px" }}
              />

              <h3 style={{ marginTop: "10px" }}>{video.title}</h3>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}