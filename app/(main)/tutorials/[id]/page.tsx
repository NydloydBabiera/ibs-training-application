
import { tutorials } from "@/data/tutorials";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function VideoPage({
  params,
}: Props) {
  const { id } = await params;

  const tutorial = tutorials.find(
    (item) => item.id === Number(id)
  );

  if (!tutorial) {
    notFound();
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">
        {tutorial.title}
      </h1>

      <video
        controls
        className="w-full rounded-lg shadow"
      >
        <source
          src={tutorial.videoUrl}
          type="video/mp4"
        />
        Your browser does not support video playback.
      </video>

      <p className="mt-4 text-gray-600">
        {tutorial.description}
      </p>
    </div>
  );
}