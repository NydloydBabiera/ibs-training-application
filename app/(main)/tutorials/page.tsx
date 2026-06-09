"use client";
import { tutorials } from "@/data/tutorials";
import { useAuthStore } from "@/lib/stores/useAuthStore";
import { useLoadingStore } from "@/lib/stores/useLoadingStore";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Role {
  type: string;
}

interface Tutorial {
  role: string;
  name: string;
  url: string;
  title: string;
}

export default function Tutorials() {
  const user = useAuthStore((state) => state.user);
  const [userRoles, setUserRoles] = useState<string[]>([]);
  const [tutorials, setTutorials] = useState<Record<string, any[]>>({});
  const { startLoading, stopLoading } = useLoadingStore();

  useEffect(() => {
    if (!user) return;

    setUserRoles(user.roles);
  }, [user, setUserRoles]);

  useEffect(() => {
    if (!userRoles || userRoles.length === 0) return;

    const fetchTutorials = async () => {
      try {
        startLoading("Loading tutorials...");
        const res = await fetch(
          `/api/tutorials?roles=${encodeURIComponent(
            JSON.stringify(userRoles),
          )}`,
        );

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data = await res.json();
        console.log("🚀 ~ fetchTutorials ~ data:", data);

        const groupedByRole = data.reduce((acc: any, item: any) => {
          const role = item.role;

          if (!acc[role]) {
            acc[role] = [];
          }

          acc[role].push(item);

          return acc;
        }, {});

        setTutorials(groupedByRole);
      } catch (error) {
        console.error("Failed to fetch tutorials:", error);
      } finally {
        stopLoading();
      }
    };

    fetchTutorials();
  }, [userRoles]);

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-text-secondary text-3xl font-bold mb-6">
        WELCOME {user?.name}
      </h1>

      <div className="grid gap-4">
        {Object.entries(tutorials).map(([role, videos]) => (
          <div key={role} className="mb-6">
            <h2 className="text-xl text-text-secondary font-bold mb-3 border-b pb-1">
              {role}
            </h2>

            <div className="grid gap-2">
              {(videos as Tutorial[]).map((video) => (
                <div
                  key={video.url}
                  className="text-text-secondary p-3 border rounded cursor-pointer hover:bg-gray-100"
                  onClick={() => window.open(`${video.url}`)}
                >
                  {video.title}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
