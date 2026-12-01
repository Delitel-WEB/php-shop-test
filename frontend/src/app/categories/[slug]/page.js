import ProductList from "@/components/ProductList/ProductList";

export const instant = false;
export default async function CategoriesPage({params}){
    const {slug} = await params

    return <ProductList category={slug}/>
}