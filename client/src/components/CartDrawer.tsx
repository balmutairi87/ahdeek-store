import React from 'react';
import { Product } from '../const';
import { Sheet, SheetContent, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Trash2, ShoppingBag, Send, AlertCircle, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

export interface CartItem {
  product: Product;
  quantity: number;
  options: Record<string, string>;
  notes: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
}

export default function CartDrawer({ isOpen, onClose, cartItems, onRemoveItem, onClearCart }: CartDrawerProps) {
  const totalPrice = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    // صياغة رسالة الطلب النهائية بأسلوب شاعري ومنسق للغاية
    let messageText = `مرحباً متجر أهديك 🤎\n\nأود إتمام طلب السلة الشرائية الخاص بي:\n`;
    
    cartItems.forEach((item, idx) => {
      messageText += `\n*${idx + 1}. ${item.product.name}*\n`;
      messageText += `• الكمية: ${item.quantity}\n`;
      messageText += `• السعر: ${(item.product.price * item.quantity).toFixed(2)} $\n`;
      
      Object.entries(item.options).forEach(([k, v]) => {
        messageText += `• ${k}: ${v}\n`;
      });
      
      if (item.notes) {
        messageText += `• تفاصيل التخصيص: "${item.notes}"\n`;
      }
    });

    messageText += `\n----------------------\n`;
    messageText += `*المجموع الإجمالي: ${totalPrice.toFixed(2)} $*\n\n`;
    messageText += `يرجى تزويدي ببيانات الدفع (التحويل البنكي أو مدى) لبدء العمل على طلبي واسترجاع خفة روحي ✨🤎`;

    const encodedMessage = encodeURIComponent(messageText);
    window.open(`https://wa.me/966590741436?text=${encodedMessage}`, '_blank');
    toast.success('تم تجهيز سلتك! جاري الانتقال لواتساب لإرسال الطلب...');
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="left" className="w-full sm:max-w-md bg-card text-card-foreground border-border text-right flex flex-col justify-between p-0" dir="rtl">
        
        {/* ترويسة السلة */}
        <div className="p-5 border-b border-border/60">
          <div className="text-right space-y-1">
            <SheetTitle className="text-xl font-bold poetic-title flex items-center gap-2 text-foreground">
              <ShoppingBag className="w-5 h-5 text-secondary" />
              <span>سلتك الشاعرية</span>
              <span className="text-xs font-normal text-foreground/50">({cartItems.length} منتجات)</span>
            </SheetTitle>
            <SheetDescription className="text-xs text-foreground/60">
              استرجع خفة روحك مع من تحب بلمسة إهداء دافئة
            </SheetDescription>
          </div>
        </div>

        {/* محتوى السلة (المنتجات المضافة) */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-background/50 flex items-center justify-center border border-border">
                <ShoppingBag className="w-8 h-8 text-foreground/30" />
              </div>
              <div className="space-y-1">
                <h3 className="font-semibold text-sm text-foreground/80">سلتك خاوية الآن</h3>
                <p className="text-xs text-foreground/50 max-w-[200px] mx-auto leading-relaxed">
                  تصفح روائع الإهداءات والكتب والرسائل لتملأها بالدفء
                </p>
              </div>
            </div>
          ) : (
            cartItems.map((item, idx) => (
              <div key={idx} className="bg-background/40 border border-border/60 rounded-xl p-3.5 space-y-3 relative group">
                <button 
                  onClick={() => onRemoveItem(idx)}
                  className="absolute top-3 left-3 text-foreground/40 hover:text-red-500 transition-colors"
                  title="حذف المنتج"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <div className="flex gap-3">
                  <img 
                    src={item.product.image} 
                    alt={item.product.name} 
                    className="w-16 h-16 rounded-lg object-cover border border-border shrink-0"
                  />
                  <div className="space-y-1">
                    <h4 className="font-bold text-xs text-foreground leading-snug pl-6">
                      {item.product.name}
                    </h4>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-secondary">{(item.product.price * item.quantity).toFixed(2)} $</span>
                      <span className="text-[10px] text-foreground/50">الكمية: {item.quantity}</span>
                    </div>
                  </div>
                </div>

                {/* خيارات وتخصيص المنتج */}
                {(Object.keys(item.options).length > 0 || item.notes) && (
                  <div className="bg-background/30 rounded-lg p-2.5 space-y-1.5 border border-border/40 text-[11px] text-foreground/70">
                    {Object.entries(item.options).map(([k, v]) => (
                      <div key={k} className="flex justify-between">
                        <span className="text-foreground/50">{k}:</span>
                        <span className="font-medium text-foreground/90">{v}</span>
                      </div>
                    ))}
                    {item.notes && (
                      <div className="pt-1 border-t border-border/20 mt-1">
                        <span className="text-foreground/50 block mb-0.5">تفاصيل التخصيص:</span>
                        <p className="italic text-foreground/80 leading-relaxed bg-background/20 p-1.5 rounded border border-border/20">
                          "{item.notes}"
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* ذيل السلة (المجموع وأزرار الشراء) */}
        {cartItems.length > 0 && (
          <div className="p-5 border-t border-border/60 bg-background/30 space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between items-baseline">
                <span className="text-xs text-foreground/60">المجموع الفرعي:</span>
                <span className="text-sm font-semibold text-foreground/80">{totalPrice.toFixed(2)} $</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-xs text-foreground/60">الشحن والتسليم:</span>
                <span className="text-xs text-emerald-500 font-semibold">مجاني بالكامل (رقمي/مطبوع)</span>
              </div>
              <div className="pt-2 border-t border-border/40 flex justify-between items-baseline">
                <span className="text-sm font-bold text-foreground">المجموع الإجمالي:</span>
                <span className="text-lg font-bold text-secondary">{totalPrice.toFixed(2)} $</span>
              </div>
            </div>

            {/* تنبيه شاعري */}
            <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-2.5 text-[10px] text-foreground/80 flex items-start gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-secondary shrink-0 mt-0.5 animate-pulse" />
              <p className="leading-relaxed">
                جميع الطلبات تتم معالجتها وصياغتها يدوياً وبشكل مخصص لضمان أعلى مستويات الشاعرية والدقة لمشاعرك.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Button 
                variant="outline" 
                onClick={onClearCart}
                className="border-border hover:bg-border/30 text-xs h-11"
              >
                تفريغ السلة
              </Button>
              <Button 
                onClick={handleCheckout}
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold text-xs h-11 flex items-center justify-center gap-1.5 shadow-md active:scale-[0.98]"
              >
                <Send className="w-3.5 h-3.5 transform rotate-180" />
                <span>إرسال الطلب (واتساب)</span>
              </Button>
            </div>
          </div>
        )}

      </SheetContent>
    </Sheet>
  );
}
