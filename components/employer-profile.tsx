"use client";

import type React from "react";
import { useRef, useState } from "react";
import { Camera, Check, Edit, X } from "lucide-react";

export default function EmployerProfile() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [profile, setProfile] = useState({
    name: "Robert Jane",
    company: "Amazon",
    department: "Human Resource",
    contactNo: "6380101407",
    avatar: "/images/employer-profile.jpg",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(profile);

  const startEdit = () => {
    setDraft(profile);
    setIsEditing(true);
  };

  const cancelEdit = () => {
    setDraft(profile);
    setIsEditing(false);
  };

  const saveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    setProfile(draft);
    setIsEditing(false);
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        if (isEditing) {
          setDraft((prev) => ({ ...prev, avatar: reader.result as string }));
        } else {
          setProfile((prev) => ({ ...prev, avatar: reader.result as string }));
          setDraft((prev) => ({ ...prev, avatar: reader.result as string }));
        }
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const currentAvatar = isEditing ? draft.avatar : profile.avatar;

  return (
    <div className="text-white">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6 bg-white/10 rounded-lg p-6">
        {/* Editable Circular Profile Image */}
        <div className="relative w-36 h-36 flex-shrink-0 group">
          <div className="w-full h-full rounded-full overflow-hidden bg-gray-200 border-2 border-white/80 shadow-md">
            <img
              src={currentAvatar}
              alt={`${profile.name} profile`}
              className="w-full h-full object-cover"
            />
          </div>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            aria-label="Change profile image"
            title="Change profile image"
            className="absolute bottom-1 right-1 w-9 h-9 rounded-full bg-[#00418d] hover:bg-[#2a8bea] text-white border-2 border-white shadow-md flex items-center justify-center transition-colors"
          >
            <Camera className="w-4 h-4" />
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handlePhotoChange}
          />
        </div>

        <div className="flex-1 w-full">
          {!isEditing ? (
            <>
              <div className="flex justify-between items-start gap-4">
                <h1 className="text-3xl sm:text-4xl font-bold mb-1">
                  {profile.name}
                </h1>
                <button
                  type="button"
                  onClick={startEdit}
                  aria-label="Edit profile"
                  title="Edit profile"
                  className="text-white hover:text-[#48caed] p-1.5 rounded-md hover:bg-white/10 transition-colors"
                >
                  <Edit className="w-5 h-5" />
                </button>
              </div>

              <h2 className="text-xl sm:text-2xl mb-3 text-blue-100">
                {profile.company}
              </h2>

              <div className="space-y-1.5 text-sm sm:text-base">
                <p>
                  <span className="font-medium">Department : </span>
                  {profile.department}
                </p>
                <p>
                  <span className="font-medium">Contact No : </span>
                  {profile.contactNo}
                </p>
              </div>
            </>
          ) : (
            <form onSubmit={saveEdit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-blue-100 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={draft.name}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, name: e.target.value }))
                    }
                    required
                    className="w-full bg-[#333333] rounded px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#48caed]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-blue-100 mb-1">
                    Company
                  </label>
                  <input
                    type="text"
                    value={draft.company}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, company: e.target.value }))
                    }
                    required
                    className="w-full bg-[#333333] rounded px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#48caed]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-blue-100 mb-1">
                    Department
                  </label>
                  <input
                    type="text"
                    value={draft.department}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        department: e.target.value,
                      }))
                    }
                    required
                    className="w-full bg-[#333333] rounded px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#48caed]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-blue-100 mb-1">
                    Contact No
                  </label>
                  <input
                    type="tel"
                    value={draft.contactNo}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        contactNo: e.target.value,
                      }))
                    }
                    required
                    className="w-full bg-[#333333] rounded px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#48caed]"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white text-sm font-medium hover:opacity-90"
                >
                  <Check className="w-4 h-4" /> Save
                </button>
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded bg-[#333333] text-white text-sm font-medium hover:bg-[#444444]"
                >
                  <X className="w-4 h-4" /> Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
