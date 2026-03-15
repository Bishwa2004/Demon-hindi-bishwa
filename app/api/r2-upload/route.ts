import { NextResponse } from "next/server";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { r2 } from "../../../lib/r2";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const title = formData.get("title")?.toString() || "";
    const description = formData.get("description")?.toString() || "";
    const file = formData.get("file");

    if (!title.trim()) {
      return NextResponse.json({ error: "Missing title." }, { status: 400 });
    }

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Missing file." }, { status: 400 });
    }

    const bucket = process.env.R2_BUCKET_NAME;
    const publicBaseUrl = process.env.R2_PUBLIC_BASE_URL;

    if (!bucket || !publicBaseUrl) {
      return NextResponse.json(
        { error: "Missing R2 bucket config." },
        { status: 500 }
      );
    }

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const key = `uploads/${Date.now()}-${safeName}`;

    const arrayBuffer = await file.arrayBuffer();
    const body = Buffer.from(arrayBuffer);

    await r2.send(
      new PutObjectCommand({
        Bucket: bucket,
        Key: key,
        Body: body,
        ContentType: file.type || "video/mp4",
      })
    );

    const fileUrl = `${publicBaseUrl}/${key}`;

    return NextResponse.json({
      ok: true,
      title,
      description,
      fileUrl,
      key,
    });
  } catch (error) {
    console.error("R2 upload route error:", error);
    return NextResponse.json(
      { error: "Failed to upload file to R2." },
      { status: 500 }
    );
  }
}