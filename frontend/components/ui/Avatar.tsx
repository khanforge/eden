interface AvatarProps {
  name: string;
}

export function Avatar({ name }: AvatarProps) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-900 text-lg font-medium text-white">
      {initials}
    </div>
  );
}