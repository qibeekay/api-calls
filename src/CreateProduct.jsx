import axios from "axios";
import React, { useState } from "react";
import { toast } from "react-toastify";

const CreateProduct = () => {
  const [images, setImage] = useState(null);
  const [formdata, setFormdata] = useState({
    name: "",
    description: "",
    price: 0,
    image: File,
    quantity: 0,
    inStock: 1,
  });

  // Handle form input changes - two-way data binding
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormdata((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleImageChange = (file) => {
    setImage(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = { ...formdata, image: images };
      const res = await axios.post(
        "https://api-wholeness.ai/src/api/store/product.php",
        payload,
        {
          headers: {
            Authorization: `Bearer wholeness@haven`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("Response", res.data);
      toast.success(res.data.message);
    } catch (error) {
      console.log(error);
      toast.error("Error creating product");
    }
  };

  console.log(images);

  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        {/* name */}
        <input
          type="text"
          name="name"
          value={formdata.name}
          onChange={handleInputChange}
          id=""
        />

        {/* description */}
        <input
          type="text"
          name="description"
          value={formdata.description}
          onChange={handleInputChange}
          id=""
        />

        {/* price */}
        <input
          type="number"
          name="price"
          value={formdata.price}
          onChange={handleInputChange}
          id=""
        />

        {/* images */}
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) setImage(file);
          }}
        />

        {/* qunatity */}
        <input
          type="number"
          name="quantity"
          onChange={handleInputChange}
          id=""
        />

        {/* instock */}
        <div>
          <input
            type="radio"
            value="true"
            checked={formdata.inStock === 1}
            onChange={
              () => setFormdata({ ...formdata, inStock: 1 }) // <- boolean
            }
          />
          <p>Instock</p>
        </div>

        <div>
          <input
            type="radio"
            value="false"
            checked={formdata.inStock === 0}
            onChange={
              () => setFormdata({ ...formdata, inStock: 0 }) // <- boolean
            }
          />
          <p>Out of Stock</p>
        </div>

        <button>Submit</button>
      </form>
    </div>
  );
};

export default CreateProduct;
