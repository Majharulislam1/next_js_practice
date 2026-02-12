import { Product } from "@/app/type";
import ProductCard from "@/app/ui/productCard";


const ProductPage = async () => {

    const products = await fetch('http://localhost:5000/products', { cache: 'force-cache' });
    const data = await products.json();


    return (
        <div>
            <h1 className="text-center py-30 text-2xl font-bold
             text-green-600">All Products</h1>

            <div className="grid grid-cols-3 gap-4 pt-10 container max-w-4/5 mx-auto">
                {
                    data.map((product: Product) => <ProductCard key={product.id} product={product} />)
                }
            </div>


        </div>
    );
};

export default ProductPage;