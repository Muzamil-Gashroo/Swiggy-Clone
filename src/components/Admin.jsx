import React, { useState } from "react";

export default function Admin() {
  const [restaurant, setRestaurant] = useState({
    offer: "",
    title: "",
    rating: "",
    minTime: "",
    maxTime: "",
    name: "",
    place: ""
  });

  const [menu, setMenu] = useState([{ item: "", price: "", description: "" }]);
  const [image, setImage] = useState(null);
  const [dragOver, setDragOver] = useState(false);

  const handleRestaurantChange = (e) => {
    const { name, value } = e.target;
    setRestaurant({ ...restaurant, [name]: value });
  };

  const handleMenuChange = (index, e) => {
    const { name, value } = e.target;
    const updated = [...menu];
    updated[index][name] = value;
    setMenu(updated);
  };

  const addMenuItem = () => {
    setMenu([...menu, { item: "", price: "", description: "" }]);
  };

  const handleImageDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    setImage(file);
  };

  const handleImageSelect = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    Object.keys(restaurant).forEach(key => formData.append(key, restaurant[key]));
    formData.append("image", image);
    formData.append("menu", JSON.stringify(menu));

    try {
      // 🔗 Backend API endpoint (edit if deployed)
      const res = await fetch("http://localhost:8080/api/admin/add-restaurant", {
        method: "POST",
        body: formData
      });

      const data = await res.json();
      alert(data.message);
    } catch (err) {
      console.error(err);
      alert("Error uploading restaurant");
    }
  };

  return (
    <div className="min-h-screen bg-gray-600 text-white flex flex-col items-center p-6">
      <h1 className="text-2xl font-semibold mb-6">Add Restaurant & Menu</h1>

      <form onSubmit={handleSubmit} className="bg-gray-800 p-6 rounded-lg w-full max-w-lg space-y-4">

        {/* Image Upload */}
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleImageDrop}
          className={`p-6 border-2 ${dragOver ? "border-blue-400" : "border-gray-600"} border-dashed rounded-lg text-center cursor-pointer`}
          onClick={() => document.getElementById("imageInput").click()}
        >
          {image ? (
            <p>{image.name}</p>
          ) : (
            <p>📸 Drop or Click to Upload Restaurant Image</p>
          )}
          <input
            type="file"
            id="imageInput"
            accept="image/*"
            onChange={handleImageSelect}
            hidden
          />
        </div>

        {/* Restaurant Inputs */}
        {Object.keys(restaurant).map((key) => (
          <input
            key={key}
            name={key}
            placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
            value={restaurant[key]}
            onChange={handleRestaurantChange}
            className="w-full p-2 rounded bg-gray-700 outline-none"
          />
        ))}

        {/* Menu Section */}
        <h2 className="text-lg mt-4">Menu Items</h2>
        {menu.map((m, idx) => (
          <div key={idx} className="space-y-2 bg-gray-700 p-3 rounded">
            <input
              name="item"
              placeholder="Item"
              value={m.item}
              onChange={(e) => handleMenuChange(idx, e)}
              className="w-full p-2 rounded bg-gray-600"
            />
            <input
              name="price"
              placeholder="Price"
              type="number"
              value={m.price}
              onChange={(e) => handleMenuChange(idx, e)}
              className="w-full p-2 rounded bg-gray-600"
            />
            <textarea
              name="description"
              placeholder="Description"
              value={m.description}
              onChange={(e) => handleMenuChange(idx, e)}
              className="w-full p-2 rounded bg-gray-600"
            />
          </div>
        ))}

        <button
          type="button"
          onClick={addMenuItem}
          className="w-full bg-blue-600 hover:bg-blue-700 p-2 rounded mt-2"
        >
          + Add Menu Item
        </button>

        <button type="submit" className="w-full bg-green-600 hover:bg-green-700 p-2 rounded">
          Submit
        </button>
      </form>
    </div>
  );
}
