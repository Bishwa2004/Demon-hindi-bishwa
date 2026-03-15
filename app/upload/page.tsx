"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { supabase } from "../../lib/supabase";

export default function UploadPage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!title.trim() || !file) {
      alert("Please choose a file and enter a title.");
      return;
    }

    setSaving(true);

    try {
      const formData = new FormData();
      formData.append("title", title.trim());
      formData.append("description", description.trim());
      formData.append("file", file);

      const uploadRes = await fetch("/api/r2-upload", {
        method: "POST",
        body: formData,
      });

      const uploadData = await uploadRes.json();

      if (!uploadRes.ok) {
        throw new Error(uploadData.error || "Upload failed.");
      }

      const { error } = await supabase.from("videos").insert([
        {
          title: title.trim(),
          description: description.trim(),
          video_url: uploadData.fileUrl,
        },
      ]);

      if (error) {
        throw new Error(error.message);
      }

      router.push("/");
      router.refresh();
    } catch (err) {
      console.error("Upload error:", err);
      alert(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#141414",
        color: "white",
        padding: "40px 24px",
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <Link href="/" style={{ color: "#ef4444" }}>
          ← Back to home
        </Link>

        <div
          style={{
            maxWidth: "700px",
            margin: "32px auto 0",
            background: "#1c1c1c",
            borderRadius: "16px",
            padding: "32px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
          }}
        >
          <h1 style={{ fontSize: "40px", marginBottom: "8px" }}>Upload Video</h1>
          <p style={{ color: "#a1a1aa", marginBottom: "24px" }}>
            Upload a video file to Cloudflare R2.
          </p>

          <div style={{ display: "grid", gap: "16px" }}>
            <div>
              <label style={{ display: "block", marginBottom: "8px" }}>Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter video title"
                style={{
                  width: "100%",
                  padding: "14px",
                  borderRadius: "8px",
                  border: "1px solid #3f3f46",
                  background: "#111",
                  color: "white",
                }}
              />
            </div>

            <div>
              <label style={{ display: "block", marginBottom: "8px" }}>
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Add a short description"
                style={{
                  width: "100%",
                  minHeight: "120px",
                  padding: "14px",
                  borderRadius: "8px",
                  border: "1px solid #3f3f46",
                  background: "#111",
                  color: "white",
                }}
              />
            </div>

            <div>
              <label style={{ display: "block", marginBottom: "8px" }}>
                Video File
              </label>
              <input
                type="file"
                accept="video/mp4,video/*"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                style={{
                  width: "100%",
                  padding: "14px",
                  borderRadius: "8px",
                  border: "1px solid #3f3f46",
                  background: "#111",
                  color: "white",
                }}
              />
            </div>

            <button
              onClick={handleSave}
              disabled={saving}
              style={{
                background: "#e50914",
                color: "white",
                border: "none",
                borderRadius: "8px",
                padding: "14px 20px",
                fontWeight: 700,
                cursor: saving ? "not-allowed" : "pointer",
                opacity: saving ? 0.7 : 1,
              }}
            >
              {saving ? "Uploading..." : "Upload Video"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}