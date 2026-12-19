/**
 * RAZA DIGITAL EMPIRE - Temporary Image QR Upload Proxy
 * Deploy this file as a Cloudflare Worker.
 * Images are forwarded to Litterbox for 72-hour hosting; this Worker stores nothing.
 */

const ALLOWED_ORIGIN = "https://ghazi0786.github.io";
const MAX_IMAGE_SIZE = 20 * 1024 * 1024;
const UPLOAD_URL = "https://litterbox.catbox.moe/resources/internals/api.php";

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS, GET",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin"
  };
}

function reply(body, status, origin, contentType = "text/plain; charset=utf-8") {
  return new Response(body, {
    status,
    headers: {
      ...corsHeaders(origin),
      "Content-Type": contentType,
      "Cache-Control": "no-store"
    }
  });
}

export default {
  async fetch(request) {
    const origin = request.headers.get("Origin");

    if (origin !== ALLOWED_ORIGIN) {
      return new Response("Origin not allowed.", { status: 403 });
    }

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          ...corsHeaders(origin),
          "Access-Control-Max-Age": "86400"
        }
      });
    }

    if (request.method === "GET") {
      return reply("RDE image upload service is ready.", 200, origin);
    }

    if (request.method !== "POST") {
      return reply("Method not allowed.", 405, origin);
    }

    try {
      const incoming = await request.formData();
      const file = incoming.get("fileToUpload");

      if (!(file instanceof File) || !file.type.startsWith("image/")) {
        return reply("Please upload a valid image.", 400, origin);
      }

      if (file.size === 0 || file.size > MAX_IMAGE_SIZE) {
        return reply("Image must be greater than 0 bytes and no larger than 20 MB.", 413, origin);
      }

      const outgoing = new FormData();
      outgoing.append("reqtype", "fileupload");
      outgoing.append("time", "72h");
      outgoing.append("fileToUpload", file, file.name || "image");

      const upstream = await fetch(UPLOAD_URL, {
        method: "POST",
        body: outgoing
      });

      if (!upstream.ok) {
        return reply("Temporary image hosting rejected the upload.", 502, origin);
      }

      const imageUrl = (await upstream.text()).trim();

      if (!/^https:\/\/\S+$/i.test(imageUrl)) {
        return reply("Temporary image hosting did not return a valid image link.", 502, origin);
      }

      return reply(imageUrl, 200, origin);
    } catch {
      return reply("Image upload failed. Please try again.", 502, origin);
    }
  }
};
