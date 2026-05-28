export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  type: 'electronic' | 'printed' | 'both';
  salesCount?: number;
  rating?: number;
  features?: string[];
  options?: {
    name: string;
    choices: string[];
  }[];
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  icon?: string;
}

export const CATEGORIES: Category[] = [
  { id: 'all', name: 'الكل' },
  { id: 'printed-books', name: 'الكتب المطبوعة', description: 'رحلة في بحر الإهداء المطبوع الفاخر' },
  { id: 'digital-books', name: 'الكتب الرقمية', description: 'دفء شاعري بلمسة إلكترونية فورية' },
  { id: 'custom-letters', name: 'رسائل حسب الطلب', description: 'رسائل وكلمات نكتبها خصيصاً لتعبر عن مشاعرك' },
  { id: 'ready-letters', name: 'رسائل جاهزة', description: 'نصوص عتيقة منتقاة بعناية تلامس الروح' },
  { id: 'mugs-accessories', name: 'أكواب وإكسسوارات', description: 'تفاصيل يومية دافئة ترافق قهوتك وقراءتك' }
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'إنشاء كتاب مطبوع - من كتابة خفة -',
    description: 'كتاب ورقي فاخر مخصص بالكامل، يُكتب ويُصمم خصيصاً لمن تحب ليعبر عن عمق مشاعرك بأسلوب شاعري عتيق ومؤثر.',
    price: 61.47,
    originalPrice: 75.00,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/89404368/nUDvUSV7PuKckNcS4Zhkxa/khifah_book_printed-WjFMojHdNcxsejULwpnJqM.webp',
    category: 'printed-books',
    type: 'printed',
    salesCount: 535,
    rating: 5,
    features: [
      'الكتاب ورقي فاخر مقاس A5 عالي الجودة',
      'يتكون من 10 صفحات تشمل الغلاف، الإهداء الشاعري، والختام الدافئ',
      'إمكانية إضافة باركود لأغنية خاصة تفتح داخل الكتاب لدمج الكلمة باللحن',
      'نرسل لك نسخة إلكترونية لمراجعتها واعتمادها بالكامل قبل الطباعة النهائية',
      'تغليف عتيق مميز مع ختم شمعي كلاسيكي جاهز للإهداء الفاخر'
    ],
    options: [
      {
        name: 'نوع الإهداء',
        choices: ['حب وشغف', 'صداقة وامتنان', 'اعتذار ورجاء', 'وداع وذكرى', 'تخرج وإنجاز']
      },
      {
        name: 'إضافة باركود أغنية',
        choices: ['نعم، أريد إضافة باركود أغنية (+5.00 $)', 'لا، لا أريد']
      }
    ]
  },
  {
    id: '2',
    name: 'رسالة عتيقة مخصصة - بالختم الشمعي -',
    description: 'رسالة مكتوبة بخط اليد بأسلوب نثري بليغ على ورق بردي عتيق، مغلقة بختم شمعي أحمر كلاسيكي لتعبر عن مشاعرك بصدق وعمق.',
    price: 18.50,
    originalPrice: 24.00,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/89404368/nUDvUSV7PuKckNcS4Zhkxa/khifah_letter_custom-hH6TfsR5gkoxMiVnVoFAXV.webp',
    category: 'custom-letters',
    type: 'printed',
    salesCount: 342,
    rating: 4.9,
    features: [
      'ورق بردي عتيق فاخر ذو ملمس محكم وجميل',
      'تُكتب الكلمات خصيصاً بناءً على تفاصيل علاقتكم التي تزودنا بها',
      'تُختم يدوياً بالشمع الأحمر الكلاسيكي بختم متجر خفة الخاص',
      'تُغلف داخل ظرف عتيق وتُعطر برائحة الورد المجفف الدافئة'
    ],
    options: [
      {
        name: 'طريقة الكتابة',
        choices: ['خط يدوي كلاسيكي فاخر', 'طباعة بـخط عتيق (آلة كاتبة)']
      }
    ]
  },
  {
    id: '3',
    name: 'كوب شاعري - بالخط العربي والذهب -',
    description: 'كوب سيراميك مصنوع يدوياً بحواف ذهبية خفيفة، يحمل عبارات وخطوط عربية منتقاة تلامس الروح مع كل رشفة دافئة.',
    price: 22.00,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/89404368/nUDvUSV7PuKckNcS4Zhkxa/khifah_mug_custom-NJboTMBigxwGtML7GCbRKA.webp',
    category: 'mugs-accessories',
    type: 'printed',
    salesCount: 189,
    rating: 4.8,
    features: [
      'سيراميك فاخر عالي الجودة آمن للاستخدام وغسالة الأطباق',
      'نقوش بارزة وخطوط عربية بليغة (مثل: والروح بـزيارتكَ تخِفّ)',
      'حواف مطلية ببريق الذهب العتيق الرقيق لتجربة شرب راقية',
      'يأتي داخل صندوق هدايا كرتوني عتيق ومحمي بالكامل'
    ],
    options: [
      {
        name: 'العبارة المكتوبة',
        choices: ['والروح بـزيارتكَ تخِفّ', 'أنت الدفء في برد الأيام', 'شغف اللقاء وجمال التفاصيل']
      }
    ]
  },
  {
    id: '4',
    name: 'كتاب خفة الرقمي - نسخة الروح -',
    description: 'كتيب إلكتروني شاعري جاهز للتحميل الفوري، يحتوي على نصوص أدبية ملهمة وقصائد تلامس القلب وتسترجع خفة روحك مع من تحب.',
    price: 12.00,
    originalPrice: 19.00,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/89404368/nUDvUSV7PuKckNcS4Zhkxa/khifah_book_printed-WjFMojHdNcxsejULwpnJqM.webp',
    category: 'digital-books',
    type: 'electronic',
    salesCount: 890,
    rating: 5,
    features: [
      'تحميل فوري بصيغة PDF عالية الجودة متوافقة مع جميع الأجهزة والآيباد',
      'يحتوي على 15 نصاً أدبياً نثرياً شاعرياً مكتوباً بحب وعمق',
      'تصميم داخلي عتيق مريح للعين يحاكي تصفح المخطوطات القديمة',
      'يتضمن باركودات تفاعلية مدمجة لتشغيل مقاطع موسيقية هادئة أثناء القراءة'
    ]
  },
  {
    id: '5',
    name: 'مجموعة رسائل الحب والاعتذار الجاهزة',
    description: 'مجموعة مجهزة من 5 رسائل ورقية عتيقة مغلفة بختم شمعي، تحتوي على نصوص بليغة ومشاعر صادقة جاهزة للإهداء المباشر في شتى المناسبات.',
    price: 29.00,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/89404368/nUDvUSV7PuKckNcS4Zhkxa/khifah_letter_custom-hH6TfsR5gkoxMiVnVoFAXV.webp',
    category: 'ready-letters',
    type: 'printed',
    salesCount: 156,
    rating: 4.7,
    features: [
      'خمس رسائل ورقية عتيقة منتقاة بعناية فائقة لمناسبات مختلفة',
      'تشمل رسائل: (شوق، اعتذار، حب دافئ، امتنان، عهد ووعد)',
      'كل رسالة مغلقة بختم شمعي مستقل وظرف عتيق خاص بها',
      'تأتي المجموعة كاملة داخل محفظة جلدية كلاسيكية فاخرة'
    ]
  },
  {
    id: '6',
    name: 'كتابة نص خاص حسب الطلب - إلكتروني -',
    description: 'صياغة نص أدبي شاعري مخصص لك بالكامل من قبل كتاب متجر خفة، يُرسل لك إلكترونياً بجودة فائقة لتستخدمه في إهداءاتك ورسائلك الخاصة.',
    price: 15.00,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/89404368/nUDvUSV7PuKckNcS4Zhkxa/khifah_letter_custom-hH6TfsR5gkoxMiVnVoFAXV.webp',
    category: 'custom-letters',
    type: 'electronic',
    salesCount: 612,
    rating: 4.9,
    features: [
      'نص نثري أدبي بليغ يُكتب بناءً على قصتكم ومشاعركم الخاصة',
      'تسليم إلكتروني سريع خلال 24 إلى 48 ساعة كحد أقصى',
      'يُرسل النص بصيغة نصية قابلة للنسخ بالإضافة لبطاقة مصممة بشكل عتيق وجاهزة للإرسال والطباعة',
      'إمكانية طلب تعديل واحد مجاني على النص لضمان ملاءمته الكاملة لرغبتك'
    ]
  }
];

export const REVIEWS = [
  {
    id: '1',
    name: 'سارة العتيبي',
    rating: 5,
    comment: 'الكتاب المطبوع فاق كل توقعاتي! الكلمات تلامس الروح والتغليف عتيق وجميل جداً مع الختم الشمعي ورائحة الورد الدافئة. شكراً خفة على هذا الإبداع.',
    date: 'منذ يومين'
  },
  {
    id: '2',
    name: 'عبدالرحمن خالد',
    rating: 5,
    comment: 'طلبت رسالة مخصصة مع الختم الشمعي لزوجتي في ذكرى زواجنا، صياغة الكلمات كانت بليغة جداً وعبرت عن كل مشاعري بصدق. تجربة رائعة وسأكررها بالتأكيد.',
    date: 'منذ أسبوع'
  },
  {
    id: '3',
    name: 'نورة البقمي',
    rating: 5,
    comment: 'كوب (والروح بزيارتك تخف) قطعة فنية مذهلة! الخط العربي رائع والتفاصيل الذهبية على الحواف دافئة جداً. رفيقي اليومي مع قهوة الصباح.',
    date: 'منذ أسبوعين'
  }
];
