"use client";

import { useEffect, useState } from "react";
import { useGroups } from "@/hooks/useGroups";
import { useAssignGroups } from "@/hooks/useEmployees";
import { Button } from "@/components/ui/Button";
import { Loader } from "@/components/ui/Loader";

interface GroupAssignmentProps {
  employeeCode: string;
  currentGroups: string[];
}

export function GroupAssignment({ employeeCode, currentGroups }: GroupAssignmentProps) {
  const { data: groups, isLoading } = useGroups();
  const { mutate, isPending, isSuccess } = useAssignGroups(employeeCode);
  console.table(groups);
  console.log(currentGroups);
  const [selected, setSelected] = useState<string[]>(currentGroups);

  useEffect(() => {
    setSelected(currentGroups);
  }, [currentGroups]);

  const toggleGroup = (groupId: string) => {
    setSelected((prev) =>
      prev.includes(groupId) ? prev.filter((_id) => _id !== groupId) : [...prev, groupId]
    );
  };

  const handleSave = () => {
    mutate({ groupIds: selected });
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-6">
        <Loader />
      </div>
    );
  }

  if (!groups?.length) {
    return <p className="text-sm text-gray-500">No groups available.</p>;
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        {groups.map((group) => (
          <label
            key={group._id}
            className="flex items-center gap-2 rounded-md border border-gray-200 px-3 py-2 text-sm hover:bg-gray-50"
          >
            <input
              type="checkbox"
              checked={selected.includes(group._id)}
              onChange={() => toggleGroup(group._id)}
              className="h-4 w-4 rounded border-gray-300"
            />
            {group.name}
          </label>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <Button onClick={handleSave} disabled={isPending}>
          {isPending ? "Saving..." : "Save Groups"}
        </Button>
        {isSuccess && <span className="text-sm text-green-600">Saved</span>}
      </div>
    </div>
  );
}