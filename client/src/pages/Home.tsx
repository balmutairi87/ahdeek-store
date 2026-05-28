import React, { useState } from 'react';
import { CATEGORIES, PRODUCTS, REVIEWS, Product } from '../const';
import ProductDetailsModal from '../components/ProductDetailsModal';
import CartDrawer, { CartItem } from '../components/CartDrawer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { 
  ShoppingBag, 
  BookOpen, 
  Mail, 
  Coffee, 
  Heart, 
  Star, 
  Check, 
  Phone, 
  Instagram, 
  MessageCircle, 
  Twitter, 
  ChevronLeft, 
  Award, 
  Sparkles, 
  Compass, 
  Truck, 
  ShieldCheck, 
  Clock, 
  FileText 
} from 'lucide-react';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isDetailsOpen, setIsProductDetailsOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // تصفية المنتجات بناءً على القسم المحدد
  const filteredProducts = selectedCategory === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === selectedCategory);

  const handleOpenDetails = (product: Product) => {
    setSelectedProduct(product);
    setIsProductDetailsOpen(true);
  };

  const handleAddToCart = (product: Product, quantity: number, options: Record<string, string>, notes: string) => {
    const newItem: CartItem = {
      product,
      quantity,
      options,
      notes
    };
    setCartItems(prev => [...prev, newItem]);
  };

  const handleRemoveCartItem = (index: number) => {
    setCartItems(prev => prev.filter((_, i) => i !== index));
    toast.success('تم حذف المنتج من السلة');
  };

  const handleClearCart = () => {
    setCartItems([]);
    toast.success('تم تفريغ السلة بنجاح');
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground" dir="rtl">
      
      {/* شريط الإعلان العلوي الشاعري */}
      <div className="bg-secondary text-secondary-foreground text-center py-2 px-4 text-xs font-semibold tracking-wide flex items-center justify-center gap-2 shadow-sm animate-pulse">
        <Sparkles className="w-4 h-4 text-primary" />
        <span>تنبيه هام📌 استرجع خفة روحك مع من تحب - نوفر شحن لجميع مناطق المملكة وتسليم رقمي فوري</span>
      </div>

      {/* الترويسة الرئيسية (Header) */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-md border-b border-border/60 py-4 px-4 md:px-8 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          
          {/* الشعار */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-secondary/20 border border-secondary/40 flex items-center justify-center text-secondary font-bold text-xl poetic-title shadow-inner">
              أ
            </div>
            <div className="flex flex-col text-right">
              <h1 className="text-xl font-bold text-foreground tracking-wide poetic-title">متجر أهديك</h1>
              <p className="text-[10px] text-foreground/50 font-medium">والروح بـإهدائكَ تخِفّ 🤎</p>
            </div>
          </div>

          {/* روابط سريعة للواتس والسوشيال ميديا */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-foreground/70">
            <a href="#products" className="hover:text-secondary transition-colors">إهداءاتنا الشاعرية</a>
            <a href="#reviews" className="hover:text-secondary transition-colors">ماذا قالوا عنا؟</a>
            <a href="#about" className="hover:text-secondary transition-colors">من نحن؟</a>
          </nav>

          {/* زر السلة والتواصل */}
          <div className="flex items-center gap-3">
            <Button 
              variant="outline" 
              onClick={() => setIsCartOpen(true)}
              className="relative border-border/80 hover:bg-border/30 px-3.5 h-10 rounded-lg flex items-center gap-2"
            >
              <ShoppingBag className="w-4 h-4 text-secondary" />
              <span className="hidden sm:inline text-xs font-semibold">سلة الإهداء</span>
              {cartItems.length > 0 && (
                <Badge className="absolute -top-1.5 -left-1.5 bg-secondary text-secondary-foreground font-bold text-[10px] px-1.5 py-0.5 rounded-full min-w-[18px] h-[18px] flex items-center justify-center shadow-md">
                  {cartItems.length}
                </Badge>
              )}
            </Button>
            
            <a href="https://wa.me/966590741436" target="_blank" rel="noreferrer">
              <Button className="bg-emerald-600 text-white hover:bg-emerald-700 h-10 rounded-lg text-xs font-semibold flex items-center gap-1.5 px-3">
                <Phone className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">طلب واتساب</span>
              </Button>
            </a>
          </div>

        </div>
      </header>

      {/* قسم الهيرو الشاعري (Hero Section) */}
      <section className="relative py-16 md:py-28 px-4 md:px-8 overflow-hidden border-b border-border/40">
        {/* خلفية الهيرو مع تدرج داكن */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://d2xsxph8kpxj0f.cloudfront.net/89404368/nUDvUSV7PuKckNcS4Zhkxa/khifah_hero-N6KnaRwRTkiwaAAvQAQhvU.webp" 
            alt="خلفية عتيقة لمتجر أهديك" 
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6 md:space-y-8">
          <Badge className="bg-secondary/10 border border-secondary/30 text-secondary px-4 py-1.5 rounded-full text-xs font-medium tracking-wide">
            ✨ استرجع خِـــــفّــة روحك مع من تحب
          </Badge>
          
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight poetic-title text-foreground leading-tight">
            نصيغ مشاعرك الصادقة في <span className="text-secondary relative inline-block">
              كتب ورسائل عتيقة
              <span className="absolute bottom-1 left-0 w-full h-1 bg-secondary/30 rounded-full"></span>
            </span> تلامس الروح
          </h2>
          
          <p className="text-sm md:text-lg text-foreground/80 max-w-2xl mx-auto leading-relaxed">
            لأن الكلمات الصادقة تدوم، نكتب ونصمم لك هدايا ورقية وإلكترونية مخصصة بالكامل بحب وعمق بليغ. كتب مطبوعة، رسائل عتيقة بالختم الشمعي، وأكواب شاعريّة لترافق تفاصيلك الدافئة.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            <a href="#products">
              <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold px-8 py-6 rounded-lg text-sm shadow-lg w-full sm:w-auto flex items-center gap-2 transition-transform active:scale-[0.98]">
                <Compass className="w-4 h-4" /> تصفح إهداءاتنا الآن
              </Button>
            </a>
            <a href="https://wa.me/966590741436" target="_blank" rel="noreferrer">
              <Button variant="outline" className="border-border/80 hover:bg-border/20 text-foreground px-8 py-6 rounded-lg text-sm w-full sm:w-auto flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-secondary" /> تواصل مباشرة لتخصيص طلبك
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* قسم مميزات متجر أهديك (Value Proposition) */}
      <section className="py-12 bg-card/30 border-b border-border/40 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          
          <div className="flex flex-col items-center text-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary mb-1">
              <Award className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-sm text-foreground">كتابة أدبية مخصصة</h4>
            <p className="text-xs text-foreground/60 leading-relaxed max-w-[180px]">نصيغ قصتكم ومشاعركم بأسلوب نثري بليغ وشاعري فريد.</p>
          </div>

          <div className="flex flex-col items-center text-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary mb-1">
              <Truck className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-sm text-foreground">شحن سريع وآمن</h4>
            <p className="text-xs text-foreground/60 leading-relaxed max-w-[180px]">توصيل لجميع مناطق المملكة وتغليف عتيق يحمي هديتك.</p>
          </div>

          <div className="flex flex-col items-center text-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary mb-1">
              <Clock className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-sm text-foreground">تسليم رقمي فوري</h4>
            <p className="text-xs text-foreground/60 leading-relaxed max-w-[180px]">المنتجات الإلكترونية تصلك فوراً بجودة فائقة جاهزة للإرسال.</p>
          </div>

          <div className="flex flex-col items-center text-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary mb-1">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-sm text-foreground">سرية تامة وأمان</h4>
            <p className="text-xs text-foreground/60 leading-relaxed max-w-[180px]">نحافظ على خصوصية رسائلكم وتفاصيلكم الشخصية بمنتهى الأمان.</p>
          </div>

        </div>
      </section>

      {/* قسم عرض المنتجات والأقسام (Products Section) */}
      <main id="products" className="flex-1 max-w-7xl mx-auto w-full py-16 px-4 md:px-8 space-y-12">
        
        {/* عنوان القسم */}
        <div className="text-center space-y-3">
          <h3 className="text-3xl md:text-4xl font-bold poetic-title text-foreground tracking-wide">روائع أهديك الشاعريّة</h3>
          <p className="text-xs md:text-sm text-foreground/60 max-w-lg mx-auto leading-relaxed">
            تصفح أقسامنا الدافئة واختر الطريقة الأجمل لتعبر بها عما يختلج في صدرك لمن تحب.
          </p>
        </div>

        {/* فلاتر الأقسام العتيقة */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-3">
          {CATEGORIES.map(cat => (
            <Button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-full px-5 py-2 h-9 text-xs font-semibold transition-all duration-300 border ${
                selectedCategory === cat.id
                  ? 'bg-secondary text-secondary-foreground border-secondary shadow-md'
                  : 'bg-card text-card-foreground border-border/80 hover:border-secondary/60 hover:bg-border/20'
              }`}
            >
              {cat.name}
            </Button>
          ))}
        </div>

        {/* شبكة المنتجات (Products Grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 pt-4">
          {filteredProducts.map(product => (
            <div 
              key={product.id}
              className="bg-card text-card-foreground border border-border/60 rounded-xl overflow-hidden shadow-sm hover:shadow-lg hover:border-secondary/40 transition-all duration-300 flex flex-col justify-between group"
            >
              {/* صورة المنتج */}
              <div 
                className="relative aspect-square overflow-hidden bg-background cursor-pointer"
                onClick={() => handleOpenDetails(product)}
              >
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 flex flex-col space-y-1.5">
                  <span className="bg-primary/90 text-primary-foreground text-[10px] px-2.5 py-1 rounded-full font-semibold backdrop-blur-sm shadow-sm">
                    {product.type === 'printed' ? '📦 مطبوع' : product.type === 'electronic' ? '⚡ رقمي فوري' : '✨ مطبوع ورقمي'}
                  </span>
                  {product.salesCount && (
                    <span className="bg-secondary/90 text-secondary-foreground text-[9px] px-2.5 py-1 rounded-full font-semibold backdrop-blur-sm shadow-sm flex items-center gap-1">
                      <Award className="w-3 h-3" /> {product.salesCount} طلب+
                    </span>
                  )}
                </div>
              </div>

              {/* تفاصيل الكرت */}
              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-secondary font-semibold uppercase tracking-wider">
                      {CATEGORIES.find(c => c.id === product.category)?.name}
                    </span>
                    <div className="flex items-center text-yellow-500 gap-0.5">
                      <Star className="w-3 h-3 fill-current" />
                      <span className="text-[10px] font-bold text-foreground/60">{product.rating || 5}</span>
                    </div>
                  </div>

                  <h4 
                    className="font-bold text-base text-foreground leading-snug cursor-pointer hover:text-secondary transition-colors"
                    onClick={() => handleOpenDetails(product)}
                  >
                    {product.name}
                  </h4>
                  
                  <p className="text-xs text-foreground/70 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-border/40 flex items-center justify-between">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-lg font-bold text-secondary">{product.price.toFixed(2)} $</span>
                    {product.originalPrice && (
                      <span className="text-xs text-foreground/40 line-through">{product.originalPrice.toFixed(2)} $</span>
                    )}
                  </div>
                  
                  <Button 
                    onClick={() => handleOpenDetails(product)}
                    className="bg-secondary/10 hover:bg-secondary hover:text-secondary-foreground text-secondary font-bold text-xs rounded-lg px-4 h-9 border border-secondary/20 transition-all active:scale-[0.98]"
                  >
                    تفاصيل الإهداء
                  </Button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </main>

      {/* قسم التقييمات وآراء العملاء (Reviews Section) */}
      <section id="reviews" className="py-16 bg-card/20 border-t border-b border-border/40 px-4 md:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center space-y-3">
            <h3 className="text-3xl md:text-4xl font-bold poetic-title text-foreground tracking-wide">أصداء مشاعركم الدافئة</h3>
            <p className="text-xs md:text-sm text-foreground/60 max-w-lg mx-auto leading-relaxed">
              نفخر ونعتز بكل كلمة حب دافئة يشاركنا بها عملاؤنا بعد استرجاع خفة روحهم مع من يحبون.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {REVIEWS.map(review => (
              <div 
                key={review.id} 
                className="bg-card border border-border/50 rounded-xl p-6 space-y-4 shadow-sm flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-sm text-foreground">{review.name}</h4>
                    <span className="text-[10px] text-foreground/40">{review.date}</span>
                  </div>
                  <div className="flex text-yellow-500">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs text-foreground/80 leading-relaxed italic">
                    "{review.comment}"
                  </p>
                </div>
                <div className="pt-3 border-t border-border/20 flex items-center gap-1.5 text-[10px] text-secondary font-semibold">
                  <Check className="w-3.5 h-3.5 text-secondary" />
                  <span>عميل متجر أهديك مؤكد</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* قسم من نحن وقصة المتجر (About Section) */}
      <section id="about" className="py-16 max-w-4xl mx-auto px-4 md:px-8 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-secondary/15 border border-secondary/30 flex items-center justify-center text-secondary mx-auto shadow-inner">
          <BookOpen className="w-8 h-8" />
        </div>
        <h3 className="text-3xl font-bold poetic-title text-foreground">قصة أهديك.. كيف بدأت؟</h3>
        <p className="text-sm md:text-base text-foreground/80 leading-relaxed max-w-2xl mx-auto">
          انطلق متجر أهديك ليكون الملاذ الآمن والوسيط الشاعري لكل قلب يود أن يعبر عن مشاعره الصادقة بأسلوب أدبي رفيع وعميق. نحن لا نبيع مجرد كتب أو رسائل, بل نصنع جسوراً من الكلمات واللحن والجمال الكلاسيكي العتيق لتسترجعوا بها خفة الروح مع من تحبون وتخلدوا ذكرياتكم بأرقى طريقة ممكنة.
        </p>
        <div className="pt-4 flex justify-center gap-6 text-foreground/50 text-xs">
          <div className="flex items-center gap-1">
            <Check className="w-4 h-4 text-secondary" />
            <span>صياغة أدبية احترافية</span>
          </div>
          <div className="flex items-center gap-1">
            <Check className="w-4 h-4 text-secondary" />
            <span>طباعة يدوية فاخرة</span>
          </div>
          <div className="flex items-center gap-1">
            <Check className="w-4 h-4 text-secondary" />
            <span>تغليف عتيق مميز</span>
          </div>
        </div>
      </section>

      {/* تذييل المتجر (Footer) */}
      <footer className="bg-card text-card-foreground border-t border-border/60 py-12 px-4 md:px-8 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          
          {/* العمود الأول: معلومات المتجر */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-secondary/20 border border-secondary/40 flex items-center justify-center text-secondary font-bold text-lg poetic-title">
                أ
              </div>
              <h4 className="font-bold text-lg poetic-title text-foreground">متجر أهديك</h4>
            </div>
            <p className="text-xs text-foreground/60 leading-relaxed">
              مستعد تسترجع خفة روحك مع من تحب؟ نحن هنا لنصيغ لك المشاعر ونخلدها في كتب ورسائل عتيقة عبر متجر أهديك.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="https://www.instagram.com/khif.fah" target="_blank" rel="noreferrer" className="text-foreground/40 hover:text-secondary transition-colors" title="انستقرام خفة">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://www.tiktok.com/@khiifa" target="_blank" rel="noreferrer" className="text-foreground/40 hover:text-secondary transition-colors" title="تيك توك خفة">
                <MessageCircle className="w-4 h-4" />
              </a>
              <a href="https://x.com/_khiffah" target="_blank" rel="noreferrer" className="text-foreground/40 hover:text-secondary transition-colors" title="إكس خفة">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* العمود الثاني: روابط سريعة */}
          <div className="space-y-4">
            <h5 className="font-bold text-sm text-foreground">روابط تهمك</h5>
            <ul className="space-y-2 text-xs text-foreground/60">
              <li><a href="#products" className="hover:text-secondary transition-colors">تصفح المنتجات</a></li>
              <li><a href="#reviews" className="hover:text-secondary transition-colors">آراء وتجارب العملاء</a></li>
              <li><a href="#about" className="hover:text-secondary transition-colors">من نحن وقصتنا</a></li>
              <li><a href="https://linktr.ee/khiffah" target="_blank" rel="noreferrer" className="hover:text-secondary transition-colors">روابطنا الرسمية على Linktree</a></li>
            </ul>
          </div>

          {/* العمود الثالث: تواصل معنا */}
          <div className="space-y-4">
            <h5 className="font-bold text-sm text-foreground">تواصل دافئ ومباشر</h5>
            <ul className="space-y-2 text-xs text-foreground/60">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-secondary shrink-0" />
                <span>+966 59 074 1436</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-secondary shrink-0" />
                <span>support@khiffh.com</span>
              </li>
              <li className="text-[10px] text-foreground/50 leading-relaxed pt-1">
                يسعدنا الرد على استفساراتكم وتلقي طلباتكم المخصصة على مدار الساعة عبر الواتساب والمنصات الرسمية.
              </li>
            </ul>
          </div>

          {/* العمود الرابع: تنبيه وتطوير */}
          <div className="space-y-4">
            <h5 className="font-bold text-sm text-foreground">استرجع خفتك</h5>
            <div className="bg-background/40 border border-border/40 rounded-xl p-4 text-xs text-foreground/70 leading-relaxed">
              "والروح بـإهدائكَ تخِفّ، فاجعل من تحب يشعر بخفة روحه بكلماتك وهديتك الدافئة."
            </div>
          </div>

        </div>

        {/* الحقوق والتوثيق */}
        <div className="max-w-7xl mx-auto pt-8 mt-8 border-t border-border/40 text-center text-xs text-foreground/40 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© 2026 متجر أهديك. جميع الحقوق محفوظة.</p>
          <p>تم التطوير والمحاكاة الفنية بكل حب لمتجر أهديك الشاعري 🤎</p>
        </div>
      </footer>

      {/* المودالز والنوافذ العائمة */}
      <ProductDetailsModal 
        product={selectedProduct}
        isOpen={isDetailsOpen}
        onClose={() => setIsProductDetailsOpen(false)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />

    </div>
  );
}
