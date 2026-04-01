// ------------------------ قاعدة بيانات المنتجات الماركات والفلتر ------------------------
const data1 = {
    brand: [
        { name: "Dior Lipstick", price: 45, img: "https://images.unsplash.com/photo-1586495777744-4413f21062fa", desc: "Iconic long-wear lipstick with a satin finish." },
        { name: "Dior Perfume", price: 110, img: "https://www.dior.com/dw/image/v2/BGXS_PRD/on/demandware.static/-/Sites-master_dior/default/dw19d973a8/Y0000167/Y0000167_E000000840_E02_RHC.jpg?sw=640", desc: "A sophisticated floral bouquet that embodies elegance." },
        { name: "Chanel Lipstick", price: 50, img: "https://image-cdn.hypb.st/https%3A%2F%2Fhypebeast.com%2Fwp-content%2Fblogs.dir%2F6%2Ffiles%2F2019%2F01%2Fchanel-beauty-lipstick-rouge-allure-n8-asia-exclusive-1.jpg?q=75&w=800&cbr=1&fit=max", desc: "Luxurious hydrating lip color with intense pigments." },
        { name: "Chanel Perfume", price: 150, img: "https://images.unsplash.com/photo-1708733145706-82da0d0596e9?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2hhbmVsJTIwcGVyZnVtZXxlbnwwfHwwfHx8MA%3D%3D", desc: "A timeless fragrance with notes of May rose and jasmine." }
    ],
    dior: [
        { name: "Dior Lipstick", price: 45, img: "https://images.unsplash.com/photo-1586495777744-4413f21062fa", desc: "High-pigment color with sensational hydration." },
        { name: "Dior Perfume", price: 110, img: "https://www.dior.com/dw/image/v2/BGXS_PRD/on/demandware.static/-/Sites-master_dior/default/dw19d973a8/Y0000167/Y0000167_E000000840_E02_RHC.jpg?sw=640", desc: "Miss Dior: A romantic fragrance for a modern woman." }
    ],
    chanel: [
        { name: "Chanel Lipstick", price: 50, img: "https://image-cdn.hypb.st/https%3A%2F%2Fhypebeast.com%2Fwp-content%2Fblogs.dir%2F6%2Ffiles%2F2019%2F01%2Fchanel-beauty-lipstick-rouge-allure-n8-asia-exclusive-1.jpg?q=75&w=800&cbr=1&fit=max", desc: "Smooth texture with a radiant matte finish." },
        { name: "Chanel Perfume", price: 150, img: "https://images.unsplash.com/photo-1708733145706-82da0d0596e9?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2hhbmVsJTIwcGVyZnVtZXxlbnwwfHwwfHx8MA%3D%3D", desc: "The essence of luxury in every single drop." }
    ],
    men: [
        { name: "Men Perfume 1", price: 70, img: "https://images.unsplash.com/photo-1615634260167-c8cdede054de", desc: "Woody and spicy scent for the confident man." },
        { name: "Men Perfume 2", price: 85, img: "https://us.parfums-de-marly.com/cdn/shop/files/LAYTON_PERFUME-125-PACK1-1X1_CENTERED-48.webp?v=1756720687&width=533", desc: "Modern fresh fragrance with a hint of lavender." }
    ],
    women: [
        { name: "Women Blush", price: 30, img:"https://m.media-amazon.com/images/I/51wnFNSIXAL._AC_UF894,1000_QL80_.jpg", desc: "Adds a natural healthy glow to your cheeks." },
        { name: "Women Lipstick", price: 40, img: "https://monaya.shop/cdn/shop/files/OSL-L002-L208.png?v=1770198273&width=675", desc: "Creamy formula that lasts all day without drying." }
    ],
    oily: [
        { name: "Oily Skin Cleanser", price: 25, img: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc", desc: "Purifies pores and controls excess sebum production." },
        { name: "Oily Skin Toner", price: 28, img: "https://m.media-amazon.com/images/I/41GZq62+-lL._AC_SL1080_.jpg", desc: "Refines skin texture and minimizes large pores." }
    ],
    dry: [
        { name: "Dry Skin Cream", price: 35, img:"https://images.unsplash.com/photo-1571781926291-c477ebfd024b", desc: "Deep hydration cream for dry and sensitive skin." },
        { name: "Dry Skin Serum", price: 40, img:"https://media.allure.com/photos/6706c992b8029f068c4e2ab2/3:4/w_748%2Cc_limit/The%2520Ordinary%2520Hyaluronic%2520Acid%25202%2525%2520+%2520B5.png", desc: "Intensive moisture boost for a glowing complexion." }
    ],
    matte: [
        { name: "Matte Lipstick", price: 28, img: "https://www.sugarcosmetics.com/cdn/shop/files/Mettle-Liquid-Lipstick-5_65fd6049.jpg?v=1743677226&width=2000", desc: "Bold matte color that feels weightless on lips." },
        { name: "Matte Foundation", price: 38, img: "https://www.lacolors.com/cdn/shop/products/CLM351_prod_img_1024x1024.jpg?v=1507049493", desc: "Full coverage with a natural, shine-free finish." }
    ],
    glossy: [
        { name: "Glossy Lip Balm", price: 18, img: "https://f.nooncdn.com/p/pzsku/ZA6EE0DFA9EED8FB3D18DZ/45/1758183523/087a463e-847d-4cd7-9bf8-d6e1727f15ef.jpg?width=480", desc: "High-shine hydration with a hint of color." },
        { name: "Glossy Lipstick", price: 22, img: "https://5.imimg.com/data5/ECOM/Default/2024/11/466350355/OT/GK/TQ/219348076/6147fda9-3545-4202-a7b6-8785496196fe-500x500.jpg", desc: "Luminous finish for fuller-looking lips." }
    ]
};

// ------------------------ قاعدة بيانات التصنيفات العامة ------------------------
const data = {
    all: [
        { name: "Lipstick", price: 20, images: ["https://images.unsplash.com/photo-1586495777744-4413f21062fa"], desc: "Available in multiple shades for every occasion." },
        { name: "Perfume", price: 50, images: ["https://images.unsplash.com/photo-1594035910387-fea47794261f"], desc: "Refreshing scent that lingers throughout the day." },
        { name: "Shampoo", price: 15, images: ["https://natavis.com/cdn/shop/files/Natavis-Moisture-Shampoo-Natavis-35156867285207.jpg?v=1748125632&width=1500"], desc: "Enriched with biotin for strong and shiny hair." },
        { name: "Foundation", price: 35, images: ["https://www.faces.eg/dw/image/v2/BJSM_PRD/on/demandware.static/-/Sites-faces-master-catalog/default/dw002662b0/product/3548752185233_/3548752185233_.jpg?sw=800&sh=800"], desc: "Perfect blendable base for a flawless look." },
        { name: "Blush", price: 18, images: ["https://millo.com/cdn/shop/files/Your_paragraph_text_-_2025-07-10T144532.001.png?v=1752173177&width=1600"], desc: "Soft-touch powder for a natural flush." },
        { name: "Face Wash", price: 12, images: ["https://i5.walmartimages.com/seo/CeraVe-Foaming-Facial-Cleanser-Daily-Face-Wash-for-Normal-to-Oily-Skin-12-fl-oz_a74a3654-07aa-47c6-9377-117b3a532e6e.fc02eb8e8fc31ee17f086caa896a8d87.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF"], desc: "Gentle daily cleanser for all skin types." },
        { name: "Hair Oil", price: 10, images: ["https://media-cdn.oriflame.com/productImage?externalMediaId=product-management-media%2FProducts%2F41568%2F41568_1.png&MediaId=15877240&Version=1"], desc: "Organic argan oil for frizz-free hair." },
        { name: "Moisturizer", price: 25, images: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQn7TgR2VO0FtLonfmZXDxG6jMcUjnUJKCN5A&s"], desc: "24-hour hydration with vitamin E and C." },
        { name: "Gift Box 1", price: 60, images: ["https://xoxo-eg.com/cdn/shop/files/Laverne-Riyadh-The-One-Beauty-Collection-XOXO-Beau-0.jpg?v=1773353066"], desc: "Perfect collection of our best-selling minis." },
        { name: "Luxury Set", price: 120, images: ["https://xoxo-eg.com/cdn/shop/files/SKIN1004-Madagascar-Centella-Even-Tone-Kit-XOXO-Be-1392.jpg?v=1767477808"], desc: "Premium set for the ultimate pampering experience." }
    ],
    gift: [
        { name: "Gift Box 1", price: 60, images: ["https://www.essentialseg.com/cdn/shop/files/essentials-signature-vanity-box-essentials-eg-5339514.jpg?v=1760634199&width=800"], desc: "A curated selection of beauty essentials." },
        { name: "Luxury Set", price: 120, images: ["https://www.essentialseg.com/cdn/shop/files/hot-pink-barrel-full-bucket-essentials-silk-scarf-8080-bundle-essentials-eg-4747577.jpg?v=1760302847&width=800"], desc: "The ultimate gift for your loved ones." },
        { name: "Holiday Gift Set", price: 90, images: ["https://xoxo-eg.com/cdn/shop/files/Victoria-s-Secret-Travel-Shimmer-Mist-Set-XOXO-Bea-0.jpg?v=1771149109"], desc: "Sparkling scents for the holiday season." }
    ],
    perfume: [
        { name: "Dior Perfume", price: 100, images: ["https://www.dior.com/dw/image/v2/BGXS_PRD/on/demandware.static/-/Sites-master_dior/default/dw19d973a8/Y0000167/Y0000167_E000000840_E02_RHC.jpg?sw=640"], desc: "Sophisticated scent with a floral heart." },
        { name: "Chanel Perfume", price: 150, images: ["https://images.unsplash.com/photo-1708733145706-82da0d0596e9?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2hhbmVsJTIwcGVyZnVtZXxlbnwwfHwwfHx8MA%3D%3D"], desc: "A classic fragrance for timeless beauty." },
        { name: "Armani Perfume", price: 130, images: ["https://m.media-amazon.com/images/I/712Y9svqdZL._AC_UF350,350_QL80_.jpg"], desc: "A fresh aquatic scent with deep woody notes." }
    ],
    makeup: [
        { name: "Foundation", price: 35, images: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAUcZkbGKhdik7ZtFJ7gepfqyTqhCLFDgJSg&s"], desc: "Medium to full coverage with SPF protection." },
        { name: "Mascara", price: 20, images: ["https://www.mazaya.eg/media/catalog/product/3/0/30149649.jpg"], desc: "Volumizing mascara for bold, black lashes." },
        { name: "Blush", price: 18, images: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTs-J0BP2SSimC2t8T1bSKn-FuSFCbD1urtPQ&s"], desc: "Lightweight formula for a radiant glow." },
        { name: "Highlighter", price: 22, images: ["https://i0.wp.com/www.cosmostoreegypt.com/wp-content/uploads/2023/09/sheglam-glowin-up-highlighter-stick-tea-cake.jpg?fit=500%2C500&ssl=1"], desc: "Instant strobe effect for high-points of the face." },
        { name: "Concealer", price: 28, images: ["https://media.zid.store/edb7c96a-af6f-4356-8d95-089b21db6851/f880fdb6-113d-4ccc-830d-0ea85a9d5d38.webp"], desc: "Hides imperfections and dark circles instantly." }
    ],
    skincare: [
        { name: "Face Wash", price: 12, images: ["https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/niv/niv01609/y/22.jpg"], desc: "Deep cleanses without stripping natural oils." },
        { name: "Moisturizer", price: 25, images: ["https://anteage.com/cdn/shop/products/AnteAGE_Moisturizer_1_600x600_crop_center.jpg?v=1677694952"], desc: "Non-greasy formula for soft, supple skin." },
        { name: "Toner", price: 15, images: ["https://static.beautytocare.com/cdn-cgi/image/width=1600,height=1600,f=auto/media/catalog/product//t/h/the-ordinary-saccharomyces-ferment-30-milky-toner-100ml.jpg"], desc: "Balances skin pH and removes impurities." },
        { name: "Serum", price: 40, images: ["https://bashrety.tv/cdn/shop/files/acti-white-serum_800x.jpg?v=1687266510"], desc: "Brightening serum with Vitamin C and Hyaluronic acid." }
    ],
    hair: [
        { name: "Shampoo", price: 15, images: ["https://natavis.com/cdn/shop/files/Natavis-Moisture-Shampoo-Natavis-35156867285207.jpg?v=1748125632&width=1500"], desc: "Restores hair health and adds natural volume." },
        { name: "Hair Oil", price: 10, images: ["https://justhuman.co.in/cdn/shop/files/Asset14_4209927b-44c7-41bb-a725-ea1dbe0a4215.jpg?v=1711106665&width=1500"], desc: "Protects hair from heat and pollution." },
        { name: "Hair Mask", price: 20, images: ["https://aseliagroup.com/wp-content/uploads/2024/01/hair-mask-250-gm.jpg.webp"], desc: "Deep conditioning treatment for damaged hair." },
        { name: "Conditioner", price: 18, images: ["https://eparkville.com/cdn/shop/files/ClaryHairConditioner300ml.png?v=1733875683"], desc: "Detangles and smoothens hair effortlessly." }
    ]
};

// ------------------------ عناصر الصفحة ------------------------
const container = document.getElementById("products");
const title = document.getElementById("title");
const search = document.getElementById("search");

// ------------------------ دمج المنتجات وتوحيد الشكل ------------------------
function getProducts(catOrFilter) {
    const cat1 = data[catOrFilter] || [];
    const cat2 = data1[catOrFilter] || [];

    const formattedCat1 = cat1.map(p => ({ ...p, images: p.images || [p.img] }));
    const formattedCat2 = cat2.map(p => ({ ...p, images: p.images || [p.img || 'https://via.placeholder.com/150'] }));

    return [...formattedCat1, ...formattedCat2];
}

// ------------------------ عرض المنتجات ------------------------
function render(products){
    container.innerHTML = "";

    products.forEach((p, index) => {
        container.innerHTML += `
            <div class="card">
                <img src="${p.images ? p.images[0] : p.img}" class="product-img">
                <div class="info">
                    <h4>${p.name}</h4>
                    <p class="desc">${p.desc || 'No description available.'}</p>
                    <p><b>$${p.price}</b></p>
                </div>
                <button id="add-cart-${index}">Add to Cart</button>
            </div>
        `;
    });

    products.forEach((p, index) => {
        const btn = document.getElementById(`add-cart-${index}`);
        if(btn) {
            btn.addEventListener('click', () => {
                addToCart(p);
            });
        }
    });
}

// ------------------------ وظائف التحميل ------------------------
function loadCategory(cat){
    title.innerText = cat.toUpperCase();
    render(getProducts(cat));
}

function loadFilter(filter){
    title.innerText = filter.toUpperCase();
    render(getProducts(filter));
}

// ------------------------ البحث ------------------------
search.addEventListener("input", e => {
    const value = e.target.value.toLowerCase();
    const allProducts = [...Object.values(data), ...Object.values(data1)]
                        .flat()
                        .map(p => ({ ...p, images: p.images || [p.img || 'https://via.placeholder.com/150'] }));

    const filtered = allProducts.filter(p => p.name.toLowerCase().includes(value));
    render(filtered);
});

// ------------------------ Cart Logic ------------------------
function addToCart(item) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(item);
    localStorage.setItem("cart", JSON.stringify(cart));
    
    // إظهار الرسالة
    const notify = document.getElementById("cart-notification");
    if (notify) {
        notify.style.display = "block"; // إظهار

        // إخفاء الرسالة تلقائياً بعد 3 ثواني
        setTimeout(() => {
            notify.style.display = "none";
        }, 3000);
    }
    
    // تحديث عداد السلة
    updateCartCount(); 
}

function updateCartCount(){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const cartCount = document.getElementById("cart-count");
    if(cartCount) cartCount.innerText = cart.length;
}

// ------------------------ إدارة المستخدم ------------------------
document.addEventListener("DOMContentLoaded", () => {
    const userDisplay = document.getElementById("user-display");
    const loggedInUser = localStorage.getItem("user");

    if (loggedInUser && userDisplay) {
        userDisplay.innerHTML = `
            Welcome, ${loggedInUser.split('@')[0]} | 
            <a href="#" onclick="logout()" style="color: #c5a059; font-weight: bold;">Logout</a>
        `;
    }
    updateCartCount();
    render(getProducts('all')); // العرض الأولي للمنتجات
});

function logout() {
    localStorage.removeItem("user");
    location.reload();
}