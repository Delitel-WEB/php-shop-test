'use client'

import {useEffect, useState} from "react";
import {apiFetch} from "@/lib/api";
import {Pagination} from "@heroui/react";
import ProductCard from "@/components/ProductCard/ProductCard";
import {ProductCardSkeleton} from "@/components/ProductCard/ProductCard";

export default function ProductList({category=null}) {
    const [products, setProducts] = useState(null);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);


    const getProducts = async () => {
        try{
            const response = await apiFetch(`/products?page=${page}&limit=12`);
            setProducts(response.data.data);
            setTotalPages(response.data.meta.last_page);
        }
        catch(err){
        }
    }

    const getProductsInCategory = async () => {
        try{
            const response = await apiFetch(`/categories/${category}/products?limit=12`);
            setProducts(response.data.data);
            setTotalPages(response.data.meta.last_page);
        }
        catch(err){}
    }

    useEffect(() => {
        if (!category) {
            getProducts();
        }
        else{
            getProductsInCategory();
        }
    }, [page])

    return (
        <div className="h-full flex flex-col justify-between">
            <div className="list flex gap-3 flex-wrap">
                {
                    products && products.length > 0 &&
                    products.map((product) => (
                        <ProductCard key={product.id} category={product.category} name={product.name} image={product.image} price={product.price} />
                    ))
                }
                {
                    !products &&
                    Array.from({ length: 12 }).map((_, index) => (
                        <ProductCardSkeleton key={index}/>
                    ))
                }
            </div>
            <Pagination className="justify-center mb-6">
                <Pagination.Content>
                    <Pagination.Item>
                        <Pagination.Previous isDisabled={page === 1} onPress={() => setPage((p) => p - 1)}>
                            <Pagination.PreviousIcon />
                            <span>Предыдущая</span>
                        </Pagination.Previous>
                    </Pagination.Item>
                    {Array.from({length: totalPages}, (_, i) => i + 1).map((p) => (
                        <Pagination.Item key={p}>
                            <Pagination.Link isActive={p === page} onPress={() => setPage(p)}>
                                {p}
                            </Pagination.Link>
                        </Pagination.Item>
                    ))}
                    <Pagination.Item>
                        <Pagination.Next isDisabled={page === totalPages} onPress={() => setPage((p) => p + 1)}>
                            <span>Следующая</span>
                            <Pagination.NextIcon />
                        </Pagination.Next>
                    </Pagination.Item>
                </Pagination.Content>
            </Pagination>
        </div>
    )
}