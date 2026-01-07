import { Dialog } from "@radix-ui/react-dialog";
import { useState, useEffect } from "react";

export default function TodoModal({ open, onClose, todo, onSave }) {
  const [title, setTitle] = useState(todo?.title || "");

  useEffect(() => {
    setTitle(todo?.title || "");
  }, [todo]);

  const handleSave = () => {
    if (title.trim()) onSave({ ...todo, title });
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <Dialog.Overlay className="fixed inset-0 bg-black opacity-30" />
      <Dialog.Content className="fixed top-1/2 left-1/2 bg-white p-6 rounded shadow-lg -translate-x-1/2 -translate-y-1/2 w-96">
        <Dialog.Title className="text-lg font-bold mb-2">Edit Todo</Dialog.Title>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border w-full p-2 rounded mb-4"
        />
        <div className="flex justify-end gap-2">
          <button className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400" onClick={onClose}>
            Cancel
          </button>
          <button className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600" onClick={handleSave}>
            Save
          </button>
        </div>
      </Dialog.Content>
    </Dialog>
  );
}
