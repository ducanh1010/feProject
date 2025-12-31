// app/product/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { ProductApiClient } from '@/app/product/api';
import { Eye, Trash2, Pencil, MoreVertical, Plus } from "lucide-react";
import Link from 'next/link';

// Import ShadCN components
import { Button } from '@/components/ui/button';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from "sonner"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function ProductList() {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [productToDelete, setProductToDelete] = useState<{id: string, name: string} | null>(null);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

    // Fetch products
    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const productApiClient = new ProductApiClient();
            const data = await productApiClient.getAll();
            setProducts(data);
        } catch (error) {
            console.error('Failed to fetch products:', error);
            toast("Xoa Thanh Cong.")

        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!productToDelete) return;

        try {
            const apiClient = new ProductApiClient();
            const success = await apiClient.delete(productToDelete.id);

            if (success) {
                // Update UI immediately
                setProducts(prev => prev.filter(p => p.id !== productToDelete.id));

                // Show success toast
                toast("Xoa Thanh Cong.")
            } else {
                toast("Xoa Thanh Cong.")

            }
        } catch (error) {
            console.error('Delete error:', error);
            toast("Xoa Thanh Cong.")

        } finally {
            // Reset state
            setProductToDelete(null);
            setIsDeleteDialogOpen(false);
        }
    };

    const openDeleteDialog = (product: any) => {
        setProductToDelete({ id: product.id, name: product.name });
        setIsDeleteDialogOpen(true);
    };

    if (loading) {
        return (
            <div className="p-8 flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                    <p className="text-muted-foreground">Loading products...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="p-8">
            {/* AlertDialog cho delete confirmation */}
            <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the product
                            <span className="font-semibold text-foreground"> "{productToDelete?.name}"</span>
                            and remove it from our servers.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel onClick={() => setProductToDelete(null)}>
                            Cancel
                        </AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleDelete}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                            Delete
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Product List</h1>
                    <p className="text-muted-foreground mt-2">
                        Manage your products and inventory
                    </p>
                </div>
                <Link href="/product/create">
                    <Button className="gap-2 border-2 border-primary ">
                        <Plus size={16} />
                        Create Product
                    </Button>
                </Link>
            </div>

            {products.length === 0 ? (
                <Card>
                    <CardContent className="py-12 text-center">
                        <p className="text-muted-foreground mb-4">No products found.</p>
                        <Link href="/product/create">
                            <Button>Create Your First Product</Button>
                        </Link>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.map((product) => (
                        <Card key={product.id} className="hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <CardTitle className="line-clamp-1">{product.name}</CardTitle>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                                <MoreVertical size={16} />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuItem asChild>
                                                <Link href={`/product/${product.id}`} className="flex items-center cursor-pointer">
                                                    <Eye className="mr-2 h-4 w-4" />
                                                    View Details
                                                </Link>
                                            </DropdownMenuItem>
                                            <DropdownMenuItem asChild>
                                                <Link href={`/product/edit/${product.id}`} className="flex items-center cursor-pointer">
                                                    <Pencil className="mr-2 h-4 w-4" />
                                                    Edit
                                                </Link>
                                            </DropdownMenuItem>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuItem
                                                className="text-destructive focus:text-destructive"
                                                onClick={() => openDeleteDialog(product)}
                                            >
                                                <Trash2 className="mr-2 h-4 w-4" />
                                                Delete
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground mb-4 line-clamp-2">
                                    {product.description}
                                </p>
                                <div className="flex justify-between items-center">
                                    <Badge variant="secondary">
                                        {product.price.toLocaleString()} VND
                                    </Badge>
                                    <div className="flex gap-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            asChild
                                            className="h-8"
                                        >
                                            <Link href={`/product/${product.id}`}>
                                                <Eye size={14} className="mr-1" />
                                                View
                                            </Link>
                                        </Button>

                                        {/* Nút Delete riêng - cách thứ 2 */}
                                        <AlertDialog>
                                            <AlertDialogTrigger asChild>
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    className="h-8 text-destructive border-destructive/20 hover:bg-destructive/10 hover:text-destructive"
                                                >
                                                    <Trash2 size={14} className="mr-1" />
                                                    Delete
                                                </Button>
                                            </AlertDialogTrigger>
                                            <AlertDialogContent>
                                                <AlertDialogHeader>
                                                    <AlertDialogTitle>Delete Product</AlertDialogTitle>
                                                    <AlertDialogDescription>
                                                        Are you sure you want to delete
                                                        <span className="font-semibold"> "{product.name}"</span>?
                                                        This action cannot be undone.
                                                    </AlertDialogDescription>
                                                </AlertDialogHeader>
                                                <AlertDialogFooter>
                                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                    <AlertDialogAction
                                                        onClick={() => {
                                                            const apiClient = new ProductApiClient();
                                                            apiClient.delete(product.id).then(success => {
                                                                if (success) {
                                                                    setProducts(prev => prev.filter(p => p.id !== product.id));
                                                                    toast("Xoa Thanh Cong.")
                                                                }
                                                            });
                                                        }}
                                                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                                    >
                                                        Delete
                                                    </AlertDialogAction>
                                                </AlertDialogFooter>
                                            </AlertDialogContent>
                                        </AlertDialog>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}