"use client";

import { Button } from "@/components/ui/button";

interface ShareButtonsProps {
  title: string;
  url: string;
}

export default function ShareButtons({ title, url }: ShareButtonsProps) {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const shareLinks = [
    {
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
    {
      label: "Twitter / X",
      href: `https://x.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    },
    {
      label: "Email",
      href: `mailto:?subject=${encodedTitle}&body=${encodedUrl}`,
    },
  ];

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-gray-500 font-medium mr-2">Partager :</span>
      {shareLinks.map((link) => (
        <Button
          key={link.label}
          variant="outline"
          size="sm"
          className="rounded-sm border-gray-200 text-gray-600 hover:text-gray-700 hover:border-brand-200 text-xs"
          onClick={() => window.open(link.href, "_blank", "noopener,noreferrer")}
        >
          {link.label}
        </Button>
      ))}
    </div>
  );
}
