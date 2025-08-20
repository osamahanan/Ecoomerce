import axios from 'axios'
import React, { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { useNavigate, useParams } from 'react-router-dom'

const EditProduct = () => {
  const [title, setTitle] = useState("")
  const [brand, setBrand] = useState("")
  const [price, setPrice] = useState(0)
  const [description, setDescription] = useState("")
  const [image, setImage] = useState("")
  const [category, setCategory] = useState("")

  const navigate = useNavigate()
  const { id } = useParams()

  // ✅ Get existing product data to fill the form
  const getProduct = async () => {
    try {
      const { data } = await axios.get(`http://localhost:3000/api/data/get/${id}`)
      const product = data?.singleProduct

      setTitle(product.title || "")
      setBrand(product.brand || "")
      setPrice(product.price || 0)
      setDescription(product.description || "")
      setImage(product.image || "")
      setCategory(product.category || "")
    } catch (error) {
      console.log("Error fetching product:", error)
    }
  }

  useEffect(() => {
    getProduct()
  }, [id])

  // ✅ Submit update
  const handleUpdate = async (e) => {
    e.preventDefault()
    try {
      const { data } = await axios.put(`http://localhost:3000/api/data/update/${id}`, {
        title,
        brand,
        price,
        description,
        image,
        category
      })

      toast.success(data?.message || "Product updated successfully")
      navigate("/Manage_product")
    } catch (error) {
      console.log("Error updating product:", error)
      toast.error("Failed to update product")
    }
  }

  return (
    <section className="bg-white dark:bg-gray-900">
      <div className="py-8 px-4 mx-auto max-w-2xl lg:py-16">
        <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">Edit product</h2>
        <form onSubmit={handleUpdate}>
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
            <div className="sm:col-span-2">
              <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Product Title</label>
              <input onChange={(e) => setTitle(e.target.value)} value={title} type="text" id="name" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white" placeholder="Type product name" required />
            </div>
            <div className="w-full">
              <label htmlFor="brand" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Brand</label>
              <input onChange={(e) => setBrand(e.target.value)} value={brand} type="text" id="brand" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white" placeholder="Product brand" required />
            </div>
            <div className="w-full">
              <label htmlFor="price" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Price</label>
              <input onChange={(e) => setPrice(e.target.value)} value={price} type="number" id="price" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white" placeholder="$2999" required />
            </div>
            <div>
              <label htmlFor="category" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Category</label>
              <select onChange={(e) => setCategory(e.target.value)} value={category} id="category" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                <option value="">Select category</option>
                <option value="TV">TV/Monitors</option>
                <option value="PC">PC</option>
                <option value="GA">Gaming/Console</option>
                <option value="PH">Phones</option>
              </select>
            </div>
            <div>
              <label htmlFor="item-image" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Image URL</label>
              <input
                onChange={(e) => setImage(e.target.value)}
                value={image}
                type="text"
                id="item-image"
                className="bg-gray-50 border mt-1 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                placeholder="Enter image URL"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="description" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Description</label>
              <textarea onChange={(e) => setDescription(e.target.value)} value={description} id="description" rows={8} className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white" placeholder="Your description here" />
            </div>
          </div>
          <button type="submit" className="inline-flex items-center px-5 py-2.5 mt-4 sm:mt-6 text-sm font-medium text-center text-white bg-blue-600 rounded-lg focus:ring-4 focus:ring-blue-300 hover:bg-blue-700">
            Update Product
          </button>
        </form>
      </div>
    </section>
  )
}

export default EditProduct;
