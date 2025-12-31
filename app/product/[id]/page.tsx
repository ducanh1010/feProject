'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ProductApiClient } from '@/app/product/api';
import { Product } from '@/app/product/type';

export default function ProductDetail() {
    const { id } = useParams<{ id: string }>();
    const api = new ProductApiClient();

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;

        api.getById(id).then((data) => {
            setProduct(data);
            setLoading(false);
        });
    }, [id]);

    if (loading) {
        return <p className="p-8">Loading...</p>;
    }

    if (!product) {
        return <p className="p-8">Product not found</p>;
    }

    return (
        <div className="max-w-3xl mx-auto p-8">
            <Link href="/product" className="text-blue-600 hover:underline">
                ← Back to list
            </Link>

            <div className="mt-6 bg-white border rounded-xl shadow p-8">
                <h1 className="text-3xl font-bold mb-4">{product.name}</h1>

                <p className="text-gray-600 mb-6">{product.description}</p>

                <p className="text-2xl font-semibold text-blue-600">
                    {product.price.toLocaleString()} VND
                </p>
            </div>
        </div>
    );
}