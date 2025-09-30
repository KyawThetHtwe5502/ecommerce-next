"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Heart, Minus, Plus, Truck, RotateCcw } from "lucide-react"
import Image from "next/image"
import BestSellProducts from "@/app/components/BestSellProducts"
import RelatedItem from "./RelatedItem"
import { useAppDispatch, useAppSelector } from "@/app/hooks/hooks"

export default function ProductDetail() {
  const [selectedColor, setSelectedColor] = useState("white")
  const [selectedSize, setSelectedSize] = useState("M")
  const [quantity, setQuantity] = useState(2)
  const [selectedImage, setSelectedImage] = useState(0)
  const wishlist = useAppSelector((state) => state.wishlist);
  const cartList = useAppSelector((state) => state.cart)
  const dispatch = useAppDispatch();
  const productImagesByColor = {
    white: [
      "/white-gaming-controller-front-view.jpg",
      "/white-gaming-controller-side-view.jpg",
      "/white-gaming-controller-back-view.jpg",
      "/white-gaming-controller-angle-view.jpg",
    ],
    blue: [
      "/blue-gaming-controller-front-view.jpg",
      "/blue-gaming-controller-side-view.jpg",
      "/blue-gaming-controller-back-view.jpg",
      "/blue-gaming-controller-angle-view.jpg",
    ],
    red: [
      "/red-gaming-controller-front-view.jpg",
      "/red-gaming-controller-side-view.jpg",
      "/red-gaming-controller-back-view.jpg",
      "/red-gaming-controller-angle-view.jpg",
    ],
  }

  const currentProductImages = productImagesByColor[selectedColor as keyof typeof productImagesByColor]

  const colors = [
    { name: "white", value: "bg-white border-2 border-gray-300" },
    { name: "blue", value: "bg-blue-500" },
    { name: "red", value: "bg-red-500" },
  ]

  const sizes = ["XS", "S", "M", "L", "XL"]

  const handleColorChange = (colorName: string) => {
    setSelectedColor(colorName)
    setSelectedImage(0) // Reset to first image when color changes
  }

  return (
    <section>
        {/* product detail */}
    <div className="min-h-screen ">
      

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
              <Image
                src={currentProductImages[selectedImage] || "/placeholder.svg"}
                alt={`${selectedColor} Gaming Controller`} width={500} height={500}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {currentProductImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square bg-gray-100 rounded-lg overflow-hidden border-2 ${
                    selectedImage === index ? "border-blue-500" : "border-transparent"
                  }`}
                >
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${selectedColor} controller view ${index + 1}`}
                    className="w-full h-full object-cover" width={100} height={100}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 text-balance">Havic HV G-92 Gamepad</h1>
              <div className="flex items-center space-x-2 mt-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < 4 ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
                  ))}
                </div>
                <span className="text-sm text-gray-600">(150 Reviews)</span>
                <Badge variant="secondary" className="ml-2">
                  In Stock
                </Badge>
              </div>
            </div>

            <div className="text-3xl font-bold text-gray-900">$192.00</div>

            <p className="text-gray-600 leading-relaxed">
              PlayStation 5 Controller Skin High quality vinyl with air channel adhesive for easy bubble free install &
              mess free removal Pressure sensitive.
            </p>

            {/* Colors */}
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-3">Colours:</h3>
              <div className="flex space-x-3">
                {colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => handleColorChange(color.name)}
                    className={`w-8 h-8 rounded-full ${color.value} ${
                      selectedColor === color.name ? "ring-2 ring-offset-2 ring-blue-500" : ""
                    } transition-all duration-200 hover:scale-110`}
                  />
                ))}
              </div>
            </div>

            {/* Size */}
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-3">Size:</h3>
              <div className="flex space-x-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-3 py-2 text-sm border rounded-md ${
                      selectedSize === size
                        ? "border-red-500 bg-red-500 text-white"
                        : "border-gray-300 text-gray-700 hover:border-gray-400"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity and Buy */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center border border-gray-300 rounded-md">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 hover:bg-gray-100">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 py-2 border-x border-gray-300 min-w-[60px] text-center">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="p-2 hover:bg-gray-100">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <Button className="flex-1 bg-red-500 hover:bg-red-600 text-white">Buy Now</Button>
              <Button onClick={dispatch} variant="outline" size="icon">
                <Heart className="w-4 h-4" />
              </Button>
            </div>

            {/* Delivery Info */}
            <div className="space-y-4  border border-gray-500 rounded-lg">
              <div className="flex items-start space-x-3 p-6">
                <Truck className="w-5 h-5 text-gray-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-gray-900">Free Delivery</h4>
                  <p className="text-sm text-gray-600">Enter your postal code for Delivery Availability</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-6 border-t border-gray-500">
                <RotateCcw className="w-5 h-5 text-gray-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-gray-900">Return Delivery</h4>
                  <p className="text-sm text-gray-600">Free 30 Days Delivery Returns. Details</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

{/* relate item */}
<RelatedItem/>
    </section>
  )
}
