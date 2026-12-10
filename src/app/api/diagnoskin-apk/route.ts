import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

const ALLOWED_APKS = new Set([
  "app-release.apk",
  "app-arm64-v8a-release.apk",
  "app-armeabi-v7a-release.apk",
  "app-x86_64-release.apk",
]);

function getApkDir(): string {
  return (
    process.env.DIAGNOSKIN_APK_DIR ||
    ["D:", "diagnoskin", "build", "app", "outputs", "flutter-apk"].join(
      path.sep
    )
  );
}

export async function GET(request: NextRequest) {
  const file = request.nextUrl.searchParams.get("file");

  if (!file || !ALLOWED_APKS.has(file)) {
    return NextResponse.json(
      { error: "Invalid APK filename requested." },
      { status: 400 }
    );
  }

  const apkDir = getApkDir();
  const filePath = path.resolve(apkDir, file);

  if (!fs.existsSync(filePath)) {
    return NextResponse.json(
      {
        error: "APK file not found at local path.",
        expectedPath: filePath,
      },
      { status: 404 }
    );
  }

  const stat = fs.statSync(filePath);
  const nodeStream = fs.createReadStream(filePath);

  const webStream = new ReadableStream({
    start(controller) {
      nodeStream.on("data", (chunk) => controller.enqueue(chunk));
      nodeStream.on("end", () => controller.close());
      nodeStream.on("error", (err) => controller.error(err));
    },
    cancel() {
      nodeStream.destroy();
    },
  });

  return new NextResponse(webStream, {
    status: 200,
    headers: {
      "Content-Type": "application/vnd.android.package-archive",
      "Content-Disposition": `attachment; filename="${file}"`,
      "Content-Length": String(stat.size),
    },
  });
}
