'use client';

import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ProductApiClient } from '@/app/product/api';
import {Product} from "@/app/product/type";
import {zodResolver} from "@hookform/resolvers/zod";
import {productSchema} from "@/app/product/type/product_validate";
export default function CreateProduct() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const productApiClient = new ProductApiClient();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Product>({
    resolver: zodResolver(productSchema),
  });

  const onSubmit = async (data: Product) => {
    setLoading(true);

    const res = await productApiClient.create(data);

    if (res.success) {
      router.push('/product');
      router.refresh();
    } else {
      alert(`Create failed: ${JSON.stringify(res.error)}`);
    }

    setLoading(false);
  };

  return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg border border-gray-200">
          {/* Header */}
          <div className="px-8 py-6 border-b">
            <h1 className="text-2xl font-bold text-gray-800">
              Create New Product
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Fill in the information below to create a product
            </p>
          </div>

          {/* Form */}
          <form
              onSubmit={handleSubmit(onSubmit)}
              className="px-8 py-6 space-y-6"
          >
            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Product Name
              </label>
              <input
                  {...register('name')}
                  placeholder="e.g. Laptop Dell XPS 13"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              />
              {errors.name && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.name.message}
                  </p>
              )}
            </div>

            {/* Price */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Price (VND)
              </label>
              <input
                  type="number"
                  {...register('price', { valueAsNumber: true })}
                  placeholder="25000000"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              />
              {errors.price && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.price.message}
                  </p>
              )}
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Description
              </label>
              <textarea
                  {...register('description')}
                  placeholder="Describe your product..."
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 h-32 resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              />
              {errors.description && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.description.message}
                  </p>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-4 border-t">
              <button
                  type="button"
                  onClick={() => router.back()}
                  className="text-gray-600 hover:text-gray-800 font-medium"
              >
                Cancel
              </button>

              <button
                  type="submit"
                  disabled={loading}
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed transition"
              >
                {loading ? 'Creating...' : 'Create Product'}
              </button>
            </div>
          </form>
        </div>
      </div>
  );
}
