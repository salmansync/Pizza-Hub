
import CategoryFilter from '@/components/CategoryFilter';
import SearchFilter from '@/components/SearchFilter';
import { getMenu } from "@/lib/api/menuAccess";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

const MenuPage = async ({ searchParams }) => {
    const search = await searchParams;
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    const hasFullAccess =
        session?.user?.premium === true ||
        session?.user?.role === "vendor" ||
        session?.user?.role === "admin";

    const result = await getMenu();

    const menus = Array.isArray(result)
        ? result
        : Array.isArray(result?.menus)
            ? result.menus
            : [];

    const normalizedMenus = menus.map(item => ({
        ...item,
        ...(item.menuData || {}),
        _id: item._id,
    }));

    const filteredMenus = normalizedMenus
        .filter(item => {
            const searchValue = (search.search || '').toLowerCase().trim();

            const searchMatch =
                !searchValue ||
                (item.name || '').toLowerCase().includes(searchValue) ||
                (item.category || '').toLowerCase().includes(searchValue) ||
                (item.description || '').toLowerCase().includes(searchValue);

            const locationMatch =
                !search.location ||
                search.location === 'all' ||
                item.location === search.location;

            const categoryMatch =
                !search.category ||
                item.category?.toLowerCase() === search.category.toLowerCase();

            return searchMatch && locationMatch && categoryMatch;
        })
        .sort((a, b) => {
            if (search.sort === 'low-to-high') {
                return Number(a.price || 0) - Number(b.price || 0);
            }

            if (search.sort === 'high-to-low') {
                return Number(b.price || 0) - Number(a.price || 0);
            }

            return 0;
        });
    return (
        <section className="min-h-screen bg-[#fdfaf5] text-[#1c1917] py-10 px-5">

            <div className="mx-auto max-w-7xl flex flex-col gap-6">

                <div className="bg-[#f5efe6] rounded-2xl px-7 py-10 md:px-18 md:py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">

                    <div className="max-w-150">
                        <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#b5452a] mb-4">
                            Made around the corner
                        </p>

                        <h1 className="font-serif text-4xl sm:text-5xl md:text-[56px] font-medium leading-[1.12] tracking-[-0.02em] text-[#1c1917] mb-4">
                            Find your <em className="italic text-[#b5452a] font-medium">perfect pie.</em>
                        </h1>

                        <p className="text-[15px] leading-relaxed text-[#57534e]">
                            Good things are baking at an independent pizzeria near you.
                        </p>
                    </div>

                    <div
                        className="w-30 h-30 md:w-42 md:h-42 rounded-full bg-[#eedccf] flex items-center justify-center shrink-0"
                        aria-hidden="true"
                    >
                        <svg
                            viewBox="0 0 64 64"
                            className="w-13 h-13 md:w-18 md:h-18 stroke-[#b5452a] fill-none"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M12 42 C14 25, 25 14, 42 12" />
                            <path d="M17.5 43.5 C19.5 29.5, 29.5 19.5, 43.5 17.5" />
                            <path d="M12 42 L51 51 L42 12" />
                            <circle cx="38" cy="31" r="4.2" />
                            <circle cx="29" cy="39" r="3.5" />
                            <line x1="25" y1="29" x2="28" y2="27" />
                        </svg>
                    </div>
                </div>

                <SearchFilter menus={normalizedMenus} />

                <CategoryFilter
                    filteredMenus={filteredMenus}
                    hasFullAccess={hasFullAccess}
                />

            </div>
        </section>
    );
};

export default MenuPage;
