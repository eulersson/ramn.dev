// Node.js
import path from "path";
import { readFile } from "fs/promises";

// Next.js
import { ImageResponse } from "next/og";

// Third-Party
import sharp from "sharp";

// Project
import { getAllProjectSlugs, getOneProjectData } from "@/lib/projects";

// Image metadata
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

// Render every image at build time: `public` cannot be read from a deployed
// function, and a broken image then fails the build rather than the request
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

function readPublicFile(filePath: string) {
  // Ignored by the tracer, otherwise all of `public` ends up in the function
  return readFile(
    path.join(/* turbopackIgnore: true */ process.cwd(), "public", filePath),
  );
}

// The SVG renderer behind ImageResponse silently drops WebP images
async function getHeaderImageSrc(filePath: string) {
  const png = await sharp(await readPublicFile(filePath))
    .resize(size.width, size.height, { fit: "cover" })
    .flatten({ background: "#ffffff" })
    .png()
    .toBuffer();
  return `data:image/png;base64,${png.toString("base64")}`;
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getOneProjectData(slug);
  const metadata = project.metadata;

  const [playFairDisplayItalic, firaMono, headerImageSrc] = await Promise.all([
    readPublicFile("fonts/PlayfairDisplay-Italic.ttf"),
    readPublicFile("fonts/FiraMono-Regular.ttf"),
    getHeaderImageSrc(metadata.headerImage || metadata.heroImage),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          border: "10px solid #000",
          position: "relative",
          height: "630px",
          width: "1200px",
        }}
      >
        <img
          src={headerImageSrc}
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            display: "flex",
            height: "100%",
            width: "100%",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "42px",
          }}
        >
          <h1
            style={{
              fontFamily: "Playfair Display",
              background: "white",
              border: "2px solid #000000",
              boxShadow: "10px 10px 0 #000000",
              fontSize: "90px",
              lineHeight: "1",
              padding: "30px",
              fontWeight: "400",
              fontStyle: "italic",
            }}
          >
            {metadata.title}
          </h1>
          <h3
            style={{
              fontFamily: "Fira Mono",
              textAlign: "center",
              color: "#ffffff",
              fontSize: "40px",
              padding: "0 30px",
            }}
          >
            <span style={{ background: "#000000" }}>
              {metadata.description}
            </span>
          </h3>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: "Playfair Display",
          data: playFairDisplayItalic,
          style: "italic",
          weight: 400,
        },
        {
          name: "Fira Mono",
          data: firaMono,
          style: "normal",
          weight: 400,
        },
      ],
    },
  );
}
