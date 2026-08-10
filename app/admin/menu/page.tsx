"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Plus, Search, Pencil, Trash2, Eye } from "lucide-react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface MenuItem {
  id: number;
  name: string;
  price: string;
  image: string;
  description: string;
  category?: string;
  status?: string;
}
export default function MenuPage() {
  const [menu, setMenu] = useState<MenuItem[]>([]);

  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);

  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  const [deleteId, setDeleteId] = useState<number | null>(null);

  const emptyMenu = {
    name: "",
    price: "",
    description: "",
    image: "",
  };

  const [newMenu, setNewMenu] = useState(emptyMenu);

  const [imageFile, setImageFile] = useState<File | null>(null);

  const [viewItem, setViewItem] = useState<MenuItem | null>(null);

  useEffect(() => {
    fetch("/data/menu.json")
      .then((res) => res.json())
      .then((data) => setMenu(data));
  }, []);
  //search
  const filteredMenu = menu.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );

  //   save
  const handleSave = async () => {
    let imagePath = newMenu.image;

    if (imageFile) {
      const formData = new FormData();

      formData.append("image", imageFile);

      const uploadResponse = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const uploadData = await uploadResponse.json();

      if (uploadData.success) {
        imagePath = uploadData.imagePath;
      }
    }

    const method = editingItem ? "PUT" : "POST";
    const response = await fetch("/api/menu", {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(
        editingItem
          ? {
              ...newMenu,
              image: imagePath,
              id: editingItem.id,
            }
          : {
              ...newMenu,
              image: imagePath,
            },
      ),
    });

    const data = await response.json();

    if (data.success) {
      if (editingItem) {
        // Update local state
        setMenu((prev) =>
          prev.map((item) =>
            item.id === editingItem.id
              ? { ...newMenu, id: editingItem.id }
              : item,
          ),
        );

        toast.success("Menu item updated successfully!");
      } else {
        // Add new item
        setMenu((prev) => [
          ...prev,
          {
            id: Date.now(),
            ...newMenu,
          },
        ]);
      }
      setNewMenu(emptyMenu);
      setEditingItem(null);
      setImageFile(null);
      setShowModal(false);
    }
  };

  //cancel
  const handleCancel = () => {
    setShowModal(false);

    setNewMenu(emptyMenu);
    setImageFile(null);

    setEditingItem(null);
  };

  //editoe update menu
  const handleEdit = (item: MenuItem) => {
    setImageFile(null);
    setEditingItem(item);

    setNewMenu({
      name: item.name,
      price: item.price,
      description: item.description,
      image: item.image,
    });

    setShowModal(true);
  };
  //delete
  const handleDelete = async (id: number) => {
    const response = await fetch("/api/menu", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    const data = await response.json();

    if (data.success) {
      setMenu((prev) => prev.filter((item) => item.id !== id));
      toast.success("Menu item deleted successfully!");
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Menu Management</h1>
          <p className="text-gray-500">Manage your restaurant menu items.</p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg transition"
        >
          <Plus size={18} />
          Add Menu
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-6 max-w-md">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-700"
          size={18}
        />

        <input
          type="text"
          placeholder="Search menu..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-amber-500 outline-none"
        />
      </div>

      {/*Table */}
      <div className="bg-white overflow-hidden rounded-xl shadow">
        <div className="overflow-x-auto">
          <table className="w-full ">
            <thead className="bg-gray-200 text-gray-700 uppercase text-sm">
              <tr className="border-t hover:bg-amber-50/50 transition">
                <th className="px-6 py-4 text-left">Image</th>
                <th className="px-6 py-4 text-left">Name</th>
                <th className="px-6 py-4 text-left">Price</th>
                <th className="px-6 py-4 text-left">Description</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredMenu.map((item) => (
                <tr
                  key={item.id}
                  className="border-t hover:bg-gray-50 transition"
                >
                  <td className="px-6 py-4">
                    <div className=" overflow-hidden  object-cover  ">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={64}
                        height={64}
                        className=" w-15 h-15 rounded-full object-cover flex-shrink-0 border-2 border-yellow-500 group-hover:scale-110 transition duration-500"
                      />
                    </div>
                  </td>

                  <td className="font-semibold">{item.name}</td>

                  <td className=" px-6 py-4 text-amber-600 font-semibold">
                    ₹{item.price}
                  </td>

                  <td className="text-gray-600 max-w-xs">
                    <p className="line-clamp-1">{item.description}</p>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-3">
                      <button
                        onClick={() => setViewItem(item)}
                        className="p-2 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200"
                      >
                        <Eye size={20} />
                      </button>

                      <button
                        onClick={() => handleEdit(item)}
                        className="p-2 rounded-full bg-green-100 text-green-600 hover:bg-green-200"
                      >
                        <Pencil size={20} />
                      </button>

                      <button
                        onClick={() => setDeleteId(item.id)}
                        className="p-2 rounded-full bg-red-100 text-red-600 hover:bg-red-200"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredMenu.length === 0 && (
                <tr>
                  <td colSpan={5}>
                    <div className="flex flex-col items-center justify-center py-12">
                      <div className="bg-gray-100 p-4 rounded-full mb-3">
                        <Search size={30} className="text-gray-400" />
                      </div>

                      <h3 className="text-lg font-semibold text-gray-700">
                        No menu items found
                      </h3>

                      <p className="text-gray-500 text-sm">
                        Try searching another item or add a new menu item.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* modal */}

        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto">
              <h2 className="text-2xl font-bold mb-6 text-center">
                {editingItem ? "Edit Menu Item" : "Add Menu Item"}
              </h2>

              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Menu Name"
                  value={newMenu.name}
                  onChange={(e) =>
                    setNewMenu({ ...newMenu, name: e.target.value })
                  }
                  className="w-full border rounded-lg p-3"
                />

                <input
                  type="text"
                  placeholder="Price"
                  value={newMenu.price}
                  onChange={(e) =>
                    setNewMenu({ ...newMenu, price: e.target.value })
                  }
                  className="w-full border rounded-lg p-3"
                />

                <textarea
                  placeholder="Description"
                  rows={3}
                  value={newMenu.description}
                  onChange={(e) =>
                    setNewMenu({
                      ...newMenu,
                      description: e.target.value,
                    })
                  }
                  className="w-full border rounded-lg p-3"
                />

                <input
                  type="text"
                  placeholder="/pizza.jpg"
                  value={newMenu.image}
                  onChange={(e) =>
                    setNewMenu({
                      ...newMenu,
                      image: e.target.value,
                    })
                  }
                  className="w-full border rounded-lg p-3"
                />
                <p className="text-center text-gray-500">OR</p>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    if (e.target.files) {
                      setImageFile(e.target.files[0]);

                      setNewMenu({
                        ...newMenu,
                        image: URL.createObjectURL(e.target.files[0]),
                      });
                    }
                  }}
                  className="w-full border rounded-lg p-3"
                />

                {newMenu.image && (
                  <div className="flex justify-center">
                    <img
                      src={newMenu.image}
                      className="w-40 h-40 object-cover rounded-lg border"
                      alt="Preview"
                    />
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={handleCancel}
                  className="px-5 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
                >
                  Cancel
                </button>

                <button
                  onClick={handleSave}
                  className="px-5 py-2 rounded-lg bg-amber-500 text-white hover:bg-amber-600"
                >
                  {editingItem ? "Update" : "Save"}
                </button>
              </div>
            </div>
          </div>
        )}
        {deleteId && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 w-full max-w-sm">
              <h2 className="text-xl font-bold mb-3">Delete Menu Item?</h2>

              <p className="text-gray-600 mb-6">
                Are you sure you want to delete this menu item?
              </p>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setDeleteId(null)}
                  className="px-4 py-2 rounded-lg bg-gray-200"
                >
                  Cancel
                </button>

                <button
                  onClick={() => {
                    handleDelete(deleteId);
                    setDeleteId(null);
                  }}
                  className="px-4 py-2 rounded-lg bg-red-600 text-white"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}

        {viewItem && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">Menu Details</h2>

                <button
                  onClick={() => setViewItem(null)}
                  className="text-gray-500 hover:text-black text-xl"
                >
                  ✕
                </button>
              </div>

              <div className="relative flex justify-center mb-5">
                <Image
                  src={viewItem.image}
                  alt={viewItem.name}
                  width={250}
                  height={250}
                  className="w-56 h-56 object-cover rounded-xl"
                />
                {/* Status Badge */}

                <span className="absolute top-4 right-5 bg-green-500 text-white px-2 px-2 rounded-full text-sm font-semibold">
                  {viewItem.status || "Available"}
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-bold">{viewItem.name}</h3>

                <p className="text-amber-600 font-semibold text-lg">
                  ₹{viewItem.price}
                </p>

                <p className="text-gray-600">{viewItem.description}</p>
              </div>

              <div className="flex justify-end mt-6">
                <button
                  onClick={() => setViewItem(null)}
                  className="px-5 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      <ToastContainer position="top-right" />
    </div>
  );
}
