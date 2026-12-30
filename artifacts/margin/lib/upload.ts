// lib/upload.ts
// ─────────────────────────────────────────────────────────────────────────────
// Native file streaming helper for Supabase Storage.
//
// Replaces the legacy pattern of:
//   readAsStringAsync(uri, { encoding: "base64" }) → decode(base64) → upload(bytes)
//
// With Expo's FileSystem.uploadAsync which streams bytes directly from the
// filesystem to the server using the native HTTP stack, never materialising the
// file contents inside the JavaScript heap. This eliminates the primary source
// of OOM crashes when uploading / batch-uploading journal page photos.
// ─────────────────────────────────────────────────────────────────────────────

import * as FileSystem from "expo-file-system/legacy";
import { supabase } from "@/lib/supabase";

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  throw new Error(
    "Missing Supabase env vars in upload.ts. Ensure EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY are set."
  );
}

/**
 * Upload a local file to Supabase Storage using native HTTP streaming.
 *
 * @param bucketName  e.g. "journal_pages" or "covers"
 * @param storagePath e.g. "{userId}/{journalId}/{pageId}.jpg"
 * @param localUri    Local file:// URI returned by ImageManipulator / Camera
 * @param contentType e.g. "image/jpeg"
 * @param upsert      Whether to allow overwriting an existing object (default: false)
 */
export async function uploadNativeFile(
  bucketName: string,
  storagePath: string,
  localUri: string,
  contentType: string = "image/jpeg",
  upsert: boolean = false,
): Promise<void> {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session?.access_token) {
    throw new Error("[uploadNativeFile] No active session — cannot upload.");
  }

  const uploadUrl = `${SUPABASE_URL}/storage/v1/object/${bucketName}/${storagePath}`;

  const result = await FileSystem.uploadAsync(uploadUrl, localUri, {
    httpMethod: "POST",
    uploadType: FileSystem.FileSystemUploadType.BINARY_CONTENT,
    sessionType: FileSystem.FileSystemSessionType.FOREGROUND,
    headers: {
      "Content-Type": contentType,
      Authorization: `Bearer ${session.access_token}`,
      apikey: SUPABASE_ANON_KEY,
      ...(upsert ? { "x-upsert": "true" } : {}),
    },
  });

  if (result.status < 200 || result.status >= 300) {
    throw new Error(
      `[uploadNativeFile] Upload failed — HTTP ${result.status}: ${result.body}`,
    );
  }
}
