import React, { useState } from 'react';
import { Product } from '../const';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { ShoppingCart, Send, Heart, Star, Check, Award, AlertCircle } from 'lucide-react';

interface ProductDetailsModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, options: Record<string, string>, notes: string) => void;
}

export default function ProductDetailsModal({ product, isOpen, onClose, onAddToCart }: ProductDetailsModalProps) {
  if (!product) return null;

  const [quantity, setQuantity] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [notes, setNotes] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);

  const handleOptionChange = (optionName: string, value: string) => {
    setSelectedOptions(prev => ({
      ...prev,
      [optionName]: value
    }));
  };

  const handleAddToCart = () => {
    // التحقق من تحديد جميع الخيارات المطلوبة
    if (product.options) {
      const missingOptions = product.options.filter(opt => !selectedOptions[opt.name]);
      if (missingOptions.length > 0) {
        toast.error(`يرجى تحديد خيار: ${missingOptions[0].name}`);
        return;
      }
    }

    onAddToCart(product, quantity, selectedOptions, notes);
    toast.success('تمت إضافة المنتج إلى السلة بنجاح!');
    onClose();
    // إعادة تعيين الحقول
    setQuantity(1);
    setSelectedOptions({});
    setNotes('');
  };

  const handleWhatsAppOrder = () => {
    // التحقق من تحديد جميع الخيارات المطلوبة
    if (product.options) {
      const missingOptions = product.options.filter(opt => !selectedOptions[opt.name]);
      if (missingOptions.length > 0) {
        toast.error(`يرجى تحديد خيار: ${missingOptions[0].name}`);
        return;
      }
    }

    // تجهيز رسالة الواتساب بأسلوب شاعري وجميل
    const optionsText = Object.entries(selectedOptions)
      .map(([k, v]) => `• ${k}: ${v}`)
      .join('\n');
    
    const message = encodeURIComponent(
      `مرحباً متجر أهديك 🤎\n\nأود طلب المنتج التالي:\n*${product.name}*\n\nالكمية: ${quantity}\nالسعر الإجمالي: ${(product.price * quantity).toFixed(2)} $\n\n${optionsText ? `الخيارات المحددة:\n${optionsText}\n` : ''}${notes ? `ملاحظات وتفاصيل مخصصة:\n"${notes}"\n` : ''}\nأريد استرجاع خفة روحي مع من أحب ✨`
    );
    
    window.open(`https://wa.me/966590741436?text=${message}`, '_blank');
    toast.info('جاري توجيهك إلى واتساب لإتمام الطلب مع فريق أهديك...');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-card text-card-foreground border-border text-right p-0 sm:p-6" dir="rtl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 sm:p-0">
          
          {/* العمود الأول: صورة المنتج ومميزاته */}
          <div className="flex flex-col space-y-4">
            <div className="relative aspect-square rounded-xl overflow-hidden border border-border bg-background shadow-lg">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 right-3 flex flex-col space-y-2">
                <span className="bg-primary/90 text-primary-foreground text-xs px-3 py-1.5 rounded-full font-semibold backdrop-blur-sm">
                  {product.type === 'printed' ? '📦 مطبوع ورقي' : product.type === 'electronic' ? '⚡ تحميل رقمي فوري' : '✨ مطبوع ورقمي'}
                </span>
                {product.salesCount && (
                  <span className="bg-secondary/90 text-secondary-foreground text-xs px-3 py-1.5 rounded-full font-semibold backdrop-blur-sm flex items-center gap-1">
                    <Award className="w-3.5 h-3.5" /> تم شراؤه {product.salesCount} مرة+
                  </span>
                )}
              </div>
            </div>

            {/* مميزات المنتج بأسلوب عتيق */}
            <div className="bg-background/50 border border-border/60 rounded-xl p-4 space-y-3">
              <h4 className="text-sm font-semibold text-secondary flex items-center gap-2">
                <Award className="w-4 h-4" /> مميزات هذا الإهداء الشاعري:
              </h4>
              <ul className="space-y-2 text-xs text-foreground/80 leading-relaxed">
                {product.features?.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-secondary shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* العمود الثاني: تفاصيل الطلب والتخصيص */}
          <div className="flex flex-col space-y-5 justify-between">
            <div className="space-y-4">
              <DialogHeader className="text-right space-y-2">
                <div className="flex items-center gap-2">
                  <div className="flex items-center text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating || 5) ? 'fill-current' : ''}`} />
                    ))}
                  </div>
                  <span className="text-xs text-foreground/60">({product.rating || 5} / 5) تقييم العملاء</span>
                </div>
                <DialogTitle className="text-2xl font-bold poetic-title text-foreground tracking-wide leading-snug">
                  {product.name}
                </DialogTitle>
                <DialogDescription className="text-sm text-foreground/70 leading-relaxed mt-2">
                  {product.description}
                </DialogDescription>
              </DialogHeader>

              {/* السعر والخصم */}
              <div className="flex items-baseline gap-3 bg-background/40 p-3 rounded-lg border border-border/40">
                <span className="text-2xl font-bold text-secondary">{(product.price * quantity).toFixed(2)} $</span>
                {product.originalPrice && (
                  <span className="text-sm text-foreground/40 line-through">{(product.originalPrice * quantity).toFixed(2)} $</span>
                )}
                <span className="text-xs text-foreground/50 mr-auto">السعر شامل ضريبة القيمة المضافة</span>
              </div>

              {/* خيارات المنتج المخصصة */}
              {product.options && product.options.map((opt, idx) => (
                <div key={idx} className="space-y-2.5">
                  <Label className="text-sm font-semibold text-foreground/90 flex items-center gap-1.5">
                    <span>{opt.name}</span>
                    <span className="text-xs text-destructive">*</span>
                  </Label>
                  <RadioGroup 
                    onValueChange={(val) => handleOptionChange(opt.name, val)}
                    value={selectedOptions[opt.name] || ''}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-2"
                  >
                    {opt.choices.map((choice, cIdx) => (
                      <div key={cIdx} className="flex items-center space-x-2 space-x-reverse">
                        <RadioGroupItem value={choice} id={`opt-${idx}-${cIdx}`} className="border-border text-secondary" />
                        <Label 
                          htmlFor={`opt-${idx}-${cIdx}`} 
                          className={`text-xs p-2.5 rounded-lg border border-border/60 bg-background/30 w-full cursor-pointer hover:border-secondary/60 transition-all ${selectedOptions[opt.name] === choice ? 'border-secondary bg-secondary/10 text-secondary' : ''}`}
                        >
                          {choice}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>
              ))}

              {/* حقل تفاصيل مخصصة (قصة الإهداء، الأسماء، إلخ) */}
              <div className="space-y-2">
                <Label htmlFor="custom-notes" className="text-sm font-semibold text-foreground/90 flex items-center gap-1.5">
                  <span>تفاصيل التخصيص والأسماء (اختياري)</span>
                </Label>
                <Textarea 
                  id="custom-notes"
                  placeholder="اكتب هنا الأسماء، تفاصيل علاقتكم، قصة الإهداء، أو أي كلمات تود صياغتها بأسلوب شاعري..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="bg-background/40 border-border/80 text-xs placeholder:text-foreground/40 min-h-[80px] focus-visible:ring-secondary"
                />
                <p className="text-[10px] text-foreground/50 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3 text-secondary shrink-0" />
                  <span>فريق أهديك سيقوم بصياغة المشاعر بأسلوب أدبي بليغ بناءً على ما تدونه هنا.</span>
                </p>
              </div>
            </div>

            {/* أزرار التحكم بالكمية والطلب والواتساب */}
            <div className="space-y-3 pt-4 border-t border-border/60">
              <div className="flex items-center gap-3">
                {/* اختيار الكمية */}
                <div className="flex items-center border border-border rounded-lg bg-background/50 overflow-hidden h-11 shrink-0">
                  <button 
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="px-3 h-full hover:bg-border/30 text-foreground transition-colors"
                  >
                    -
                  </button>
                  <span className="px-4 font-semibold text-sm w-12 text-center">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(q => q + 1)}
                    className="px-3 h-full hover:bg-border/30 text-foreground transition-colors"
                  >
                    +
                  </button>
                </div>

                {/* زر الإضافة للسلة */}
                <Button 
                  onClick={handleAddToCart}
                  className="flex-1 bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold text-sm rounded-lg h-11 shadow-md transition-all active:scale-[0.98]"
                >
                  <ShoppingCart className="w-4 h-4 ml-2" /> إضافة للسلة
                </Button>

                {/* زر المفضلة */}
                <Button 
                  variant="outline"
                  onClick={() => {
                    setIsFavorite(!isFavorite);
                    toast(isFavorite ? 'تمت الإزالة من الأمنيات' : 'تمت الإضافة إلى الأمنيات 🤎');
                  }}
                  className={`px-3 rounded-lg h-11 border-border/80 hover:bg-border/20 ${isFavorite ? 'text-red-500 hover:text-red-600' : 'text-foreground/60'}`}
                >
                  <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
                </Button>
              </div>

              {/* زر الطلب الفوري عبر الواتساب (طريقة متجر خفة الأساسية للطلب) */}
              <Button 
                onClick={handleWhatsAppOrder}
                className="w-full bg-emerald-600 text-white hover:bg-emerald-700 font-semibold text-sm rounded-lg h-11 shadow-md transition-all active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4 transform rotate-180" /> اطلب فوراً عبر الواتساب (تواصل مباشر)
              </Button>
            </div>

          </div>

        </div>
      </DialogContent>
    </Dialog>
  );
}
