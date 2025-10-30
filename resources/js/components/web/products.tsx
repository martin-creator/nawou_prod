import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Button } from '../ui/button';
import { toast } from 'sonner';

interface Product {
    id: number;
    title: string;
    image: string;
    price: number;
    description: string;
}

export default function OurProducts() {
    const { products } = usePage().props as { products: Product[] };
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
    const [quantity, setQuantity] = useState(1);

    const { post, processing } = useForm();

    const addToCart = (product: Product) => {
        post(
            route('cart.add', {
                product_id: product.id,
                quantity: quantity,
            }),
            {
                preserveScroll: true,
                onSuccess: () => {
                    setIsDetailsModalOpen(false);
                    setQuantity(1);
                    toast.success(`'${product.title}' added to cart!`);
                },
            },
        );
    };

    return (
        <section className="w-full items-center bg-white pb-10 lg:pb-20">
            <div className="w-full px-5 lg:px-20">
                <div className="py-5">
                    <span className="bg-secondary/5 text-md text-secondary rounded-2xl px-4 py-3 font-medium uppercase">What We Make</span>
                    <h2 className="text-secondary mt-4 text-4xl font-bold">NAWOU Handmade Shop</h2>
                </div>

                <div className="mt-5">
                    <Swiper
                        modules={[Navigation, Pagination, Autoplay]}
                        spaceBetween={30}
                        slidesPerView={1}
                        navigation
                        pagination={{ clickable: true }}
                        autoplay={{ delay: 3000 }}
                        breakpoints={{
                            640: {
                                slidesPerView: 2,
                            },
                            768: {
                                slidesPerView: 3,
                            },
                            1024: {
                                slidesPerView: 4,
                            },
                        }}
                        className="mySwiper"
                    >
                        {products.map((product: Product) => (
                            <SwiperSlide key={product.id}>
                                <div className="border-border overflow-hidden rounded-lg border bg-white cursor-pointer hover:border-primary" onClick={() => {
                                            setSelectedProduct(product);
                                            setIsDetailsModalOpen(true);
                                        }}>
                                    <img
                                        src={product.image}
                                        alt={product.title}
                                        className="h-48 w-full  object-cover"
                                        
                                    />
                                    <div className="p-4">
                                        <h3 className="mb-2 truncate text-lg font-semibold">{product.title}</h3>
                                        <p className="truncate text-sm text-gray-600">{product.description}</p>
                                        {/* <div className="flex items-center justify-between">
                                            <span className="text-primary font-bold">UGX {product.price.toLocaleString()}</span>
                                            <Button
                                                className="bg-primary hover:bg-primary/90 rounded px-4 py-2 text-white"
                                                size={'sm'}
                                                onClick={() => {
                                                    setSelectedProduct(product);
                                                    setIsDetailsModalOpen(true);
                                                }}
                                            >
                                                Details
                                            </Button>
                                        </div> */}
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>

                {/* Product Details Modal */}
                <Dialog open={isDetailsModalOpen} onOpenChange={setIsDetailsModalOpen}>
                    <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[600px]">
                        {selectedProduct && (
                            <>
                                <DialogHeader>
                                    <DialogTitle>{selectedProduct.title}</DialogTitle>
                                </DialogHeader>
                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                    <div className="w-full">
                                        <img src={selectedProduct.image} alt={selectedProduct.title} className="h-auto w-full rounded-lg" />
                                    </div>
                                    <div className="space-y-4">
                                        <div className="overflow-y-auto rounded-md border p-2 md:max-h-100">
                                            <p className="text-gray-600">{selectedProduct.description}</p>
                                        </div>
                                        <p className="text-primary text-2xl font-bold">UGX {selectedProduct.price.toLocaleString()}</p>

                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center rounded-md border">
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="sm"
                                                    className="px-3"
                                                    onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                                                >
                                                    -
                                                </Button>
                                                <Input
                                                    type="number"
                                                    min="1"
                                                    value={quantity}
                                                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                                                    className="w-16 border-0 text-center"
                                                />
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="sm"
                                                    className="px-3"
                                                    onClick={() => setQuantity(quantity + 1)}
                                                >
                                                    +
                                                </Button>
                                            </div>
                                            <Button className="flex-1" onClick={() => addToCart(selectedProduct)} disabled={processing}>
                                                {processing ? 'Adding...' : 'Add to Cart'}
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}
                    </DialogContent>
                </Dialog>
            </div>
        </section>
    );
}
