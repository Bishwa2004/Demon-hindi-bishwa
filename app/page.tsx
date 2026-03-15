import Link from "next/link";
import { supabase } from "../lib/supabase";

export const dynamic = "force-dynamic";

type Video = {
  id: string;
  title: string;
  description: string | null;
  video_url: string;
};

export default async function HomePage() {
  const { data, error } = await supabase
    .from("videos")
    .select("*")
    .order("created_at", { ascending: false });

  const videos = (data ?? []) as Video[];
  const featured = videos[0];

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#141414",
        color: "white",
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          borderBottom: "1px solid rgba(255,255,255,0.1)",
          background: "rgba(0,0,0,0.85)",
          backdropFilter: "blur(8px)",
        }}
      >
        <div
          style={{
            maxWidth: "1400px",
            margin: "0 auto",
            padding: "16px 24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Link
            href="/"
            style={{ fontSize: "32px", fontWeight: 800, color: "#e50914" }}
          >
            MYFLIX
          </Link>

          <div style={{ display: "flex", gap: "24px" }}>
            <Link href="/" style={{ color: "white" }}>Home</Link>
            <Link href="/upload" style={{ color: "white" }}>Upload</Link>
          </div>
        </div>
      </nav>

      {featured ? (
        <section
          style={{
            minHeight: "70vh",
            display: "flex",
            alignItems: "flex-end",
            backgroundImage:
              "linear-gradient(to top, rgba(20,20,20,1), rgba(20,20,20,0.25)), url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1800&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div
            style={{
              maxWidth: "1400px",
              margin: "0 auto",
              width: "100%",
              padding: "64px 24px",
            }}
          >
            <div style={{ maxWidth: "700px" }}>
              <p
                style={{
                  marginBottom: "12px",
                  color: "#ef4444",
                  textTransform: "uppercase",
                  letterSpacing: "0.3em",
                  fontSize: "12px",
                }}
              >
                Featured
              </p>

              <h1
                style={{
                  fontSize: "56px",
                  fontWeight: 800,
                  lineHeight: 1.1,
                  marginBottom: "16px",
                }}
              >
                {featured.title}
              </h1>

              <p
                style={{
                  color: "#d4d4d8",
                  fontSize: "18px",
                  lineHeight: 1.7,
                  marginBottom: "28px",
                  maxWidth: "600px",
                }}
              >
                {featured.description || "Watch your latest featured content on MYFLIX."}
              </p>

              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <Link
                  href={`/videos/${featured.id}`}
                  style={{
                    background: "white",
                    color: "black",
                    padding: "12px 24px",
                    borderRadius: "8px",
                    fontWeight: 700,
                  }}
                >
                  ▶ Play
                </Link>

                <Link
                  href="/upload"
                  style={{
                    background: "rgba(82,82,91,0.85)",
                    color: "white",
                    padding: "12px 24px",
                    borderRadius: "8px",
                    fontWeight: 700,
                  }}
                >
                  + Upload
                </Link>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section style={{ maxWidth: "1400px", margin: "0 auto", padding: "80px 24px" }}>
          <h1 style={{ fontSize: "56px", fontWeight: 800, marginBottom: "16px" }}>
            MYFLIX
          </h1>
          <p style={{ color: "#a1a1aa", fontSize: "18px", marginBottom: "28px" }}>
            Build your own streaming platform. Add your first video to get started.
          </p>
          <Link
            href="/upload"
            style={{
              display: "inline-block",
              background: "#e50914",
              padding: "12px 24px",
              borderRadius: "8px",
              fontWeight: 700,
              color: "white",
            }}
          >
            Upload Your First Video
          </Link>
        </section>
      )}

      <section style={{ maxWidth: "1400px", margin: "0 auto", padding: "40px 24px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "24px",
          }}
        >
          <h2 style={{ fontSize: "32px", fontWeight: 700 }}>Trending Now</h2>
          <Link href="/upload" style={{ color: "#a1a1aa" }}>
            Add more videos
          </Link>
        </div>

        {error ? (
          <p style={{ color: "#f87171" }}>Error loading videos: {error.message}</p>
        ) : videos.length === 0 ? (
          <p style={{ color: "#a1a1aa" }}>No videos available yet.</p>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "24px",
            }}
          >
            {videos.map((video) => (
              <Link key={video.id} href={`/videos/${video.id}`}>
                <article
                  style={{
                    overflow: "hidden",
                    borderRadius: "16px",
                    background: "#1c1c1c",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
                  }}
                >
                  <div style={{ aspectRatio: "16 / 9", background: "black" }}>
                    <video
                      src={video.video_url}
                      muted
                      playsInline
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </div>

                  <div style={{ padding: "16px" }}>
                    <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>
                      {video.title}
                    </h3>
                    <p style={{ color: "#a1a1aa", fontSize: "14px", lineHeight: 1.6 }}>
                      {video.description || "No description available."}
                    </p>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
