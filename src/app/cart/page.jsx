
import { getUserCarts } from '@/lib/api/orders';
import { auth } from '@/lib/auth';
import {
    ArrowLeft,
    ArrowRight,
    ShoppingBag,
} from 'lucide-react';
import { headers } from 'next/headers';
import Link from 'next/link';
import CartItems from '@/components/CartItems';

const CartPage = async () => {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    const email = session?.user?.email;

    if (!email) {
        return (
            <section className="min-h-screen bg-[#fffaf6] px-5 py-20 text-center">
                <h2 className="font-serif text-3xl font-semibold text-[#29231f]">
                    Please Login First!
                </h2>
                <Link
                    href="/login"
                    className="mt-6 inline-block rounded-xl bg-[#a94331] px-7 py-3 text-sm font-semibold text-white"
                >
                    Login
                </Link>
            </section>
        );
    }

    const carts = await getUserCarts(email);

    return (
        <section className="min-h-screen bg-[#fffaf6] px-5 py-12 text-[#51483f]">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-10">
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#a94331]">
                        Your delicious selection
                    </p>

                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <div>
                            <h1 className="font-serif text-4xl font-semibold text-[#29231f] md:text-5xl">
                                My Shopping Cart
                            </h1>

                            <p className="mt-3 text-sm text-[#81766d]">
                                Review your favorite pizzas before checkout.
                            </p>
                        </div>

                        <Link
                            href="/menu"
                            className="flex w-fit items-center gap-2 text-sm font-semibold text-[#a94331] transition hover:text-[#873626]"
                        >
                            <ArrowLeft size={17} />
                            Continue Shopping
                        </Link>
                    </div>
                </div>

                {carts.length === 0 ? (
                    <div className="rounded-3xl border border-[#eee5d9] bg-white px-5 py-20 text-center shadow-sm">
                        <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-[#f5e9df]">
                            <ShoppingBag size={42} className="text-[#a94331]" />
                        </div>

                        <h2 className="font-serif text-3xl font-semibold text-[#29231f]">
                            Your Cart is Empty!
                        </h2>

                        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#81766d]">
                            Looks like you havent added any delicious pizzas yet.
                            Explore our menu and find your perfect pie.
                        </p>

                        <Link
                            href="/menu"
                            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#a94331] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#873626]"
                        >
                            Explore Menu
                            <ArrowRight size={17} />
                        </Link>
                    </div>
                ) : (
                    <CartItems initialCarts={carts} />
                )}
            </div>
        </section>
    );
};

export default CartPage;
