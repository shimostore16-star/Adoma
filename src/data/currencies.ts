import type { CurrencyInfo, ExchangeRateState, Language } from '../types';

/**
 * Comprehensive ISO 4217 world currencies list with Arabic & English names,
 * symbols, flags, and decimal precision. Default base currency is QAR.
 */
export const ISO_CURRENCIES: CurrencyInfo[] = [
  { code: 'QAR', nameAr: 'ريال قطري', nameEn: 'Qatari Riyal', symbol: 'QAR', flag: '🇶🇦', decimals: 0 },
  { code: 'SAR', nameAr: 'ريال سعودي', nameEn: 'Saudi Riyal', symbol: 'SAR', flag: '🇸🇦', decimals: 0 },
  { code: 'AED', nameAr: 'درهم إماراتي', nameEn: 'UAE Dirham', symbol: 'AED', flag: '🇦🇪', decimals: 0 },
  { code: 'KWD', nameAr: 'دينار كويتي', nameEn: 'Kuwaiti Dinar', symbol: 'KWD', flag: '🇰🇼', decimals: 2 },
  { code: 'BHD', nameAr: 'دينار بحريني', nameEn: 'Bahraini Dinar', symbol: 'BHD', flag: '🇧🇭', decimals: 2 },
  { code: 'OMR', nameAr: 'ريال عُماني', nameEn: 'Omani Rial', symbol: 'OMR', flag: '🇴🇲', decimals: 2 },
  { code: 'USD', nameAr: 'دولار أمريكي', nameEn: 'US Dollar', symbol: '$', flag: '🇺🇸', decimals: 0 },
  { code: 'EUR', nameAr: 'يورو', nameEn: 'Euro', symbol: '€', flag: '🇪🇺', decimals: 0 },
  { code: 'GBP', nameAr: 'جنيه إسترليني', nameEn: 'British Pound', symbol: '£', flag: '🇬🇧', decimals: 0 },
  { code: 'EGP', nameAr: 'جنيه مصري', nameEn: 'Egyptian Pound', symbol: 'EGP', flag: '🇪🇬', decimals: 0 },
  { code: 'JOD', nameAr: 'دينار أردني', nameEn: 'Jordanian Dinar', symbol: 'JOD', flag: '🇯🇴', decimals: 2 },
  { code: 'TRY', nameAr: 'ليرة تركية', nameEn: 'Turkish Lira', symbol: '₺', flag: '🇹🇷', decimals: 0 },
  { code: 'MAD', nameAr: 'درهم مغربي', nameEn: 'Moroccan Dirham', symbol: 'MAD', flag: '🇲🇦', decimals: 0 },
  { code: 'TND', nameAr: 'دينار تونسي', nameEn: 'Tunisian Dinar', symbol: 'TND', flag: '🇹🇳', decimals: 2 },
  { code: 'DZD', nameAr: 'دينار جزائري', nameEn: 'Algerian Dinar', symbol: 'DZD', flag: '🇩🇿', decimals: 0 },
  { code: 'IQD', nameAr: 'دينار عراقي', nameEn: 'Iraqi Dinar', symbol: 'IQD', flag: '🇮🇶', decimals: 0 },
  { code: 'LBP', nameAr: 'ليرة لبنانية', nameEn: 'Lebanese Pound', symbol: 'LBP', flag: '🇱🇧', decimals: 0 },
  { code: 'LYD', nameAr: 'دينار ليبي', nameEn: 'Libyan Dinar', symbol: 'LYD', flag: '🇱🇾', decimals: 2 },
  { code: 'SDG', nameAr: 'جنيه سوداني', nameEn: 'Sudanese Pound', symbol: 'SDG', flag: '🇸🇩', decimals: 0 },
  { code: 'SYP', nameAr: 'ليرة سورية', nameEn: 'Syrian Pound', symbol: 'SYP', flag: '🇸🇾', decimals: 0 },
  { code: 'YER', nameAr: 'ريال يمني', nameEn: 'Yemeni Rial', symbol: 'YER', flag: '🇾🇪', decimals: 0 },
  { code: 'MRU', nameAr: 'أوقية موريتانية', nameEn: 'Mauritanian Ouguiya', symbol: 'MRU', flag: '🇲🇷', decimals: 0 },
  { code: 'SOS', nameAr: 'شلن صومالي', nameEn: 'Somali Shilling', symbol: 'SOS', flag: '🇸🇴', decimals: 0 },
  { code: 'DJF', nameAr: 'فرنك جيبوتي', nameEn: 'Djiboutian Franc', symbol: 'DJF', flag: '🇩🇯', decimals: 0 },
  { code: 'KMF', nameAr: 'فرنك قمري', nameEn: 'Comorian Franc', symbol: 'KMF', flag: '🇰🇲', decimals: 0 },
  { code: 'CHF', nameAr: 'فرنك سويسري', nameEn: 'Swiss Franc', symbol: 'CHF', flag: '🇨🇭', decimals: 0 },
  { code: 'CAD', nameAr: 'دولار كندي', nameEn: 'Canadian Dollar', symbol: 'CA$', flag: '🇨🇦', decimals: 0 },
  { code: 'AUD', nameAr: 'دولار أسترالي', nameEn: 'Australian Dollar', symbol: 'A$', flag: '🇦🇺', decimals: 0 },
  { code: 'NZD', nameAr: 'دولار نيوزيلندي', nameEn: 'New Zealand Dollar', symbol: 'NZ$', flag: '🇳🇿', decimals: 0 },
  { code: 'JPY', nameAr: 'ين ياباني', nameEn: 'Japanese Yen', symbol: '¥', flag: '🇯🇵', decimals: 0 },
  { code: 'CNY', nameAr: 'يوان صيني', nameEn: 'Chinese Yuan', symbol: 'CN¥', flag: '🇨🇳', decimals: 0 },
  { code: 'KRW', nameAr: 'وون كوري جنوبي', nameEn: 'South Korean Won', symbol: '₩', flag: '🇰🇷', decimals: 0 },
  { code: 'INR', nameAr: 'روبية هندية', nameEn: 'Indian Rupee', symbol: '₹', flag: '🇮🇳', decimals: 0 },
  { code: 'PKR', nameAr: 'روبية باكستانية', nameEn: 'Pakistani Rupee', symbol: 'PKR', flag: '🇵🇰', decimals: 0 },
  { code: 'BDT', nameAr: 'تاكا بنغلاديشي', nameEn: 'Bangladeshi Taka', symbol: '৳', flag: '🇧🇩', decimals: 0 },
  { code: 'LKR', nameAr: 'روبية سريلانكية', nameEn: 'Sri Lankan Rupee', symbol: 'LKR', flag: '🇱🇰', decimals: 0 },
  { code: 'NPR', nameAr: 'روبية نيبالية', nameEn: 'Nepalese Rupee', symbol: 'NPR', flag: '🇳🇵', decimals: 0 },
  { code: 'MVR', nameAr: 'روفية مالديفية', nameEn: 'Maldivian Rufiyaa', symbol: 'MVR', flag: '🇲🇻', decimals: 0 },
  { code: 'MYR', nameAr: 'رينغيت ماليزي', nameEn: 'Malaysian Ringgit', symbol: 'RM', flag: '🇲🇾', decimals: 0 },
  { code: 'SGD', nameAr: 'دولار سنغافوري', nameEn: 'Singapore Dollar', symbol: 'S$', flag: '🇸🇬', decimals: 0 },
  { code: 'IDR', nameAr: 'روبية إندونيسية', nameEn: 'Indonesian Rupiah', symbol: 'Rp', flag: '🇮🇩', decimals: 0 },
  { code: 'THB', nameAr: 'بات تايلاندي', nameEn: 'Thai Baht', symbol: '฿', flag: '🇹🇭', decimals: 0 },
  { code: 'PHP', nameAr: 'بيزو فلبيني', nameEn: 'Philippine Peso', symbol: '₱', flag: '🇵🇭', decimals: 0 },
  { code: 'VND', nameAr: 'دونغ فيتنامي', nameEn: 'Vietnamese Dong', symbol: '₫', flag: '🇻🇳', decimals: 0 },
  { code: 'HKD', nameAr: 'دولار هونغ كونغ', nameEn: 'Hong Kong Dollar', symbol: 'HK$', flag: '🇭🇰', decimals: 0 },
  { code: 'TWD', nameAr: 'دولار تايواني جديد', nameEn: 'New Taiwan Dollar', symbol: 'NT$', flag: '🇹🇼', decimals: 0 },
  { code: 'MOP', nameAr: 'باتاكا ماكاوي', nameEn: 'Macanese Pataca', symbol: 'MOP', flag: '🇲🇴', decimals: 0 },
  { code: 'BND', nameAr: 'دولار بروناي', nameEn: 'Brunei Dollar', symbol: 'BND', flag: '🇧🇳', decimals: 0 },
  { code: 'KHR', nameAr: 'ريال كمبودي', nameEn: 'Cambodian Riel', symbol: 'KHR', flag: '🇰🇭', decimals: 0 },
  { code: 'LAK', nameAr: 'كيب لاوسي', nameEn: 'Lao Kip', symbol: 'LAK', flag: '🇱🇦', decimals: 0 },
  { code: 'MMK', nameAr: 'كيات ميانماري', nameEn: 'Myanmar Kyat', symbol: 'MMK', flag: '🇲🇲', decimals: 0 },
  { code: 'MNT', nameAr: 'توغريك منغولي', nameEn: 'Mongolian Tugrik', symbol: 'MNT', flag: '🇲🇳', decimals: 0 },
  { code: 'BTN', nameAr: 'نغولتترم بوتاني', nameEn: 'Bhutanese Ngultrum', symbol: 'BTN', flag: '🇧🇹', decimals: 0 },
  { code: 'AFN', nameAr: 'أفغاني أفغانستان', nameEn: 'Afghan Afghani', symbol: 'AFN', flag: '🇦🇫', decimals: 0 },
  { code: 'IRR', nameAr: 'ريال إيراني', nameEn: 'Iranian Rial', symbol: 'IRR', flag: '🇮🇷', decimals: 0 },
  { code: 'ILS', nameAr: 'شيكل إسرائيلي', nameEn: 'Israeli New Shekel', symbol: '₪', flag: '🇮🇱', decimals: 0 },
  { code: 'AZN', nameAr: 'مانات أذربيجاني', nameEn: 'Azerbaijani Manat', symbol: 'AZN', flag: '🇦🇿', decimals: 0 },
  { code: 'GEL', nameAr: 'لاري جورجي', nameEn: 'Georgian Lari', symbol: 'GEL', flag: '🇬🇪', decimals: 0 },
  { code: 'AMD', nameAr: 'درام أرميني', nameEn: 'Armenian Dram', symbol: 'AMD', flag: '🇦🇲', decimals: 0 },
  { code: 'KZT', nameAr: 'تينغي كازاخستاني', nameEn: 'Kazakhstani Tenge', symbol: 'KZT', flag: '🇰🇿', decimals: 0 },
  { code: 'UZS', nameAr: 'سوم أوزبكي', nameEn: 'Uzbekistani Som', symbol: 'UZS', flag: '🇺🇿', decimals: 0 },
  { code: 'KGS', nameAr: 'سوم قيرغيزي', nameEn: 'Kyrgyzstani Som', symbol: 'KGS', flag: '🇰🇬', decimals: 0 },
  { code: 'TJS', nameAr: 'سوموني طاجيكي', nameEn: 'Tajikistani Somoni', symbol: 'TJS', flag: '🇹🇯', decimals: 0 },
  { code: 'TMT', nameAr: 'مانات تركماني', nameEn: 'Turkmenistani Manat', symbol: 'TMT', flag: '🇹🇲', decimals: 0 },
  { code: 'SEK', nameAr: 'كرونة سويدية', nameEn: 'Swedish Krona', symbol: 'SEK', flag: '🇸🇪', decimals: 0 },
  { code: 'NOK', nameAr: 'كرونة نرويجية', nameEn: 'Norwegian Krone', symbol: 'NOK', flag: '🇳🇴', decimals: 0 },
  { code: 'DKK', nameAr: 'كرونة دنماركية', nameEn: 'Danish Krone', symbol: 'DKK', flag: '🇩🇰', decimals: 0 },
  { code: 'ISK', nameAr: 'كرونة آيسلندية', nameEn: 'Icelandic Krona', symbol: 'ISK', flag: '🇮🇸', decimals: 0 },
  { code: 'PLN', nameAr: 'زلوتي بولندي', nameEn: 'Polish Zloty', symbol: 'PLN', flag: '🇵🇱', decimals: 0 },
  { code: 'CZK', nameAr: 'كرونة تشيكية', nameEn: 'Czech Koruna', symbol: 'CZK', flag: '🇨🇿', decimals: 0 },
  { code: 'HUF', nameAr: 'فورنت مجري', nameEn: 'Hungarian Forint', symbol: 'HUF', flag: '🇭🇺', decimals: 0 },
  { code: 'RON', nameAr: 'ليو روماني', nameEn: 'Romanian Leu', symbol: 'RON', flag: '🇷🇴', decimals: 0 },
  { code: 'BGN', nameAr: 'ليف بلغاري', nameEn: 'Bulgarian Lev', symbol: 'BGN', flag: '🇧🇬', decimals: 0 },
  { code: 'RSD', nameAr: 'دينار صربي', nameEn: 'Serbian Dinar', symbol: 'RSD', flag: '🇷🇸', decimals: 0 },
  { code: 'BAM', nameAr: 'مارك بوسني', nameEn: 'Bosnia Convertible Mark', symbol: 'BAM', flag: '🇧🇦', decimals: 0 },
  { code: 'ALL', nameAr: 'ليك ألباني', nameEn: 'Albanian Lek', symbol: 'ALL', flag: '🇦🇱', decimals: 0 },
  { code: 'MKD', nameAr: 'دينار مقدوني', nameEn: 'Macedonian Denar', symbol: 'MKD', flag: '🇲🇰', decimals: 0 },
  { code: 'MDL', nameAr: 'ليو مولدوفي', nameEn: 'Moldovan Leu', symbol: 'MDL', flag: '🇲🇩', decimals: 0 },
  { code: 'UAH', nameAr: 'هريفنا أوكرانية', nameEn: 'Ukrainian Hryvnia', symbol: 'UAH', flag: '🇺🇦', decimals: 0 },
  { code: 'BYN', nameAr: 'روبل بيلاروسي', nameEn: 'Belarusian Ruble', symbol: 'BYN', flag: '🇧🇾', decimals: 0 },
  { code: 'RUB', nameAr: 'روبل روسي', nameEn: 'Russian Ruble', symbol: '₽', flag: '🇷🇺', decimals: 0 },
  { code: 'GIP', nameAr: 'جنيه جبل طارق', nameEn: 'Gibraltar Pound', symbol: 'GIP', flag: '🇬🇮', decimals: 0 },
  { code: 'ZAR', nameAr: 'راند جنوب أفريقي', nameEn: 'South African Rand', symbol: 'ZAR', flag: '🇿🇦', decimals: 0 },
  { code: 'NGN', nameAr: 'نيرة نيجيرية', nameEn: 'Nigerian Naira', symbol: 'NGN', flag: '🇳🇬', decimals: 0 },
  { code: 'KES', nameAr: 'شلن كيني', nameEn: 'Kenyan Shilling', symbol: 'KES', flag: '🇰🇪', decimals: 0 },
  { code: 'TZS', nameAr: 'شلن تنزاني', nameEn: 'Tanzanian Shilling', symbol: 'TZS', flag: '🇹🇿', decimals: 0 },
  { code: 'UGX', nameAr: 'شلن أوغندي', nameEn: 'Ugandan Shilling', symbol: 'UGX', flag: '🇺🇬', decimals: 0 },
  { code: 'GHS', nameAr: 'سيدي غاني', nameEn: 'Ghanaian Cedi', symbol: 'GHS', flag: '🇬🇭', decimals: 0 },
  { code: 'ETB', nameAr: 'بير إثيوبي', nameEn: 'Ethiopian Birr', symbol: 'ETB', flag: '🇪🇹', decimals: 0 },
  { code: 'RWF', nameAr: 'فرنك رواندي', nameEn: 'Rwandan Franc', symbol: 'RWF', flag: '🇷🇼', decimals: 0 },
  { code: 'MUR', nameAr: 'روبية موريشيوسية', nameEn: 'Mauritian Rupee', symbol: 'MUR', flag: '🇲🇺', decimals: 0 },
  { code: 'SCR', nameAr: 'روبية سيشيلية', nameEn: 'Seychellois Rupee', symbol: 'SCR', flag: '🇸🇨', decimals: 0 },
  { code: 'XOF', nameAr: 'فرنك غرب أفريقي', nameEn: 'West African CFA Franc', symbol: 'CFA', flag: '🇸🇳', decimals: 0 },
  { code: 'XAF', nameAr: 'فرنك وسط أفريقي', nameEn: 'Central African CFA Franc', symbol: 'FCFA', flag: '🇨🇲', decimals: 0 },
  { code: 'ZMW', nameAr: 'كواشا زامبية', nameEn: 'Zambian Kwacha', symbol: 'ZMW', flag: '🇿🇲', decimals: 0 },
  { code: 'BWP', nameAr: 'بولا بوتسوانية', nameEn: 'Botswana Pula', symbol: 'BWP', flag: '🇧🇼', decimals: 0 },
  { code: 'NAD', nameAr: 'دولار ناميبي', nameEn: 'Namibian Dollar', symbol: 'NAD', flag: '🇳🇦', decimals: 0 },
  { code: 'AOA', nameAr: 'كوانزا أنغولية', nameEn: 'Angolan Kwanza', symbol: 'AOA', flag: '🇦🇴', decimals: 0 },
  { code: 'MZN', nameAr: 'متكال موزمبيقي', nameEn: 'Mozambican Metical', symbol: 'MZN', flag: '🇲🇿', decimals: 0 },
  { code: 'MGA', nameAr: 'أرياري مدغشقري', nameEn: 'Malagasy Ariary', symbol: 'MGA', flag: '🇲🇬', decimals: 0 },
  { code: 'MWK', nameAr: 'كواشا مالاوية', nameEn: 'Malawian Kwacha', symbol: 'MWK', flag: '🇲🇼', decimals: 0 },
  { code: 'SZL', nameAr: 'ليلانجيني سوازيلاندي', nameEn: 'Swazi Lilangeni', symbol: 'SZL', flag: '🇸🇿', decimals: 0 },
  { code: 'LSL', nameAr: 'لوتي ليسوتو', nameEn: 'Lesotho Loti', symbol: 'LSL', flag: '🇱🇸', decimals: 0 },
  { code: 'GMD', nameAr: 'دالاسي غامبي', nameEn: 'Gambian Dalasi', symbol: 'GMD', flag: '🇬🇲', decimals: 0 },
  { code: 'GNF', nameAr: 'فرنك غيني', nameEn: 'Guinean Franc', symbol: 'GNF', flag: '🇬🇳', decimals: 0 },
  { code: 'LRD', nameAr: 'دولار ليبيري', nameEn: 'Liberian Dollar', symbol: 'LRD', flag: '🇱🇷', decimals: 0 },
  { code: 'SLL', nameAr: 'ليون سيراليوني', nameEn: 'Sierra Leonean Leone', symbol: 'SLE', flag: '🇸🇱', decimals: 0 },
  { code: 'SLE', nameAr: 'ليون سيراليوني جديد', nameEn: 'Sierra Leonean New Leone', symbol: 'SLE', flag: '🇸🇱', decimals: 0 },
  { code: 'CVE', nameAr: 'إسكودو الرأس الأخضر', nameEn: 'Cape Verdean Escudo', symbol: 'CVE', flag: '🇨🇻', decimals: 0 },
  { code: 'STN', nameAr: 'دوبرا ساو تومي', nameEn: 'São Tomé Dobra', symbol: 'STN', flag: '🇸🇹', decimals: 0 },
  { code: 'BIF', nameAr: 'فرنك بوروندي', nameEn: 'Burundian Franc', symbol: 'BIF', flag: '🇧🇮', decimals: 0 },
  { code: 'CDF', nameAr: 'فرنك كونغولي', nameEn: 'Congolese Franc', symbol: 'CDF', flag: '🇨🇩', decimals: 0 },
  { code: 'ERN', nameAr: 'ناكفا إريترية', nameEn: 'Eritrean Nakfa', symbol: 'ERN', flag: '🇪🇷', decimals: 0 },
  { code: 'SSP', nameAr: 'جنيه جنوب سوداني', nameEn: 'South Sudanese Pound', symbol: 'SSP', flag: '🇸🇸', decimals: 0 },
  { code: 'BRL', nameAr: 'ريال برازيلي', nameEn: 'Brazilian Real', symbol: 'R$', flag: '🇧🇷', decimals: 0 },
  { code: 'MXN', nameAr: 'بيزو مكسيكي', nameEn: 'Mexican Peso', symbol: 'MX$', flag: '🇲🇽', decimals: 0 },
  { code: 'ARS', nameAr: 'بيزو أرجنتيني', nameEn: 'Argentine Peso', symbol: 'ARS', flag: '🇦🇷', decimals: 0 },
  { code: 'CLP', nameAr: 'بيزو تشيلي', nameEn: 'Chilean Peso', symbol: 'CLP', flag: '🇨🇱', decimals: 0 },
  { code: 'COP', nameAr: 'بيزو كولومبي', nameEn: 'Colombian Peso', symbol: 'COP', flag: '🇨🇴', decimals: 0 },
  { code: 'PEN', nameAr: 'سول بيروفي', nameEn: 'Peruvian Sol', symbol: 'PEN', flag: '🇵🇪', decimals: 0 },
  { code: 'UYU', nameAr: 'بيزو أوروغواي', nameEn: 'Uruguayan Peso', symbol: 'UYU', flag: '🇺🇾', decimals: 0 },
  { code: 'PYG', nameAr: 'غواراني باراغواي', nameEn: 'Paraguayan Guarani', symbol: 'PYG', flag: '🇵🇾', decimals: 0 },
  { code: 'BOB', nameAr: 'بوليفيانو بوليفي', nameEn: 'Bolivian Boliviano', symbol: 'BOB', flag: '🇧🇴', decimals: 0 },
  { code: 'VES', nameAr: 'بوليفار فنزويلي', nameEn: 'Venezuelan Bolívar', symbol: 'VES', flag: '🇻🇪', decimals: 0 },
  { code: 'CRC', nameAr: 'كولون كوستاريكي', nameEn: 'Costa Rican Colón', symbol: 'CRC', flag: '🇨🇷', decimals: 0 },
  { code: 'PAB', nameAr: 'بالبوا بنمي', nameEn: 'Panamanian Balboa', symbol: 'PAB', flag: '🇵🇦', decimals: 0 },
  { code: 'GTQ', nameAr: 'كيتزال غواتيمالي', nameEn: 'Guatemalan Quetzal', symbol: 'GTQ', flag: '🇬🇹', decimals: 0 },
  { code: 'HNL', nameAr: 'لمبيرا هندوراسية', nameEn: 'Honduran Lempira', symbol: 'HNL', flag: '🇭🇳', decimals: 0 },
  { code: 'NIO', nameAr: 'كوردوبا نيكاراغوية', nameEn: 'Nicaraguan Córdoba', symbol: 'NIO', flag: '🇳🇮', decimals: 0 },
  { code: 'DOP', nameAr: 'بيزو دومينيكاني', nameEn: 'Dominican Peso', symbol: 'DOP', flag: '🇩🇴', decimals: 0 },
  { code: 'JMD', nameAr: 'دولار جامايكي', nameEn: 'Jamaican Dollar', symbol: 'JMD', flag: '🇯🇲', decimals: 0 },
  { code: 'TTD', nameAr: 'دولار ترينيداد وتوباغو', nameEn: 'Trinidad Dollar', symbol: 'TTD', flag: '🇹🇹', decimals: 0 },
  { code: 'BSD', nameAr: 'دولار بهامي', nameEn: 'Bahamian Dollar', symbol: 'BSD', flag: '🇧🇸', decimals: 0 },
  { code: 'BBD', nameAr: 'دولار بربادوسي', nameEn: 'Barbadian Dollar', symbol: 'BBD', flag: '🇧🇧', decimals: 0 },
  { code: 'BZD', nameAr: 'دولار بليزي', nameEn: 'Belize Dollar', symbol: 'BZD', flag: '🇧🇿', decimals: 0 },
  { code: 'XCD', nameAr: 'دولار شرق الكاريبي', nameEn: 'East Caribbean Dollar', symbol: 'XCD', flag: '🇱🇨', decimals: 0 },
  { code: 'HTG', nameAr: 'غورد هايتي', nameEn: 'Haitian Gourde', symbol: 'HTG', flag: '🇭🇹', decimals: 0 },
  { code: 'CUP', nameAr: 'بيزو كوبي', nameEn: 'Cuban Peso', symbol: 'CUP', flag: '🇨🇺', decimals: 0 },
  { code: 'AWG', nameAr: 'فلورين أروبي', nameEn: 'Aruban Florin', symbol: 'AWG', flag: '🇦🇼', decimals: 0 },
  { code: 'ANG', nameAr: 'غيلدر أنتيلي', nameEn: 'Netherlands Antillean Guilder', symbol: 'ANG', flag: '🇨🇼', decimals: 0 },
  { code: 'BMD', nameAr: 'دولار برمودي', nameEn: 'Bermudian Dollar', symbol: 'BMD', flag: '🇧🇲', decimals: 0 },
  { code: 'KYD', nameAr: 'دولار جزر كايمان', nameEn: 'Cayman Islands Dollar', symbol: 'KYD', flag: '🇰🇾', decimals: 0 },
  { code: 'GYD', nameAr: 'دولار غياني', nameEn: 'Guyanese Dollar', symbol: 'GYD', flag: '🇬🇾', decimals: 0 },
  { code: 'SRD', nameAr: 'دولار سورينامي', nameEn: 'Surinamese Dollar', symbol: 'SRD', flag: '🇸🇷', decimals: 0 },
  { code: 'FJD', nameAr: 'دولار فيجي', nameEn: 'Fijian Dollar', symbol: 'FJD', flag: '🇫🇯', decimals: 0 },
  { code: 'PGK', nameAr: 'كينا بابوا غينيا الجديدة', nameEn: 'Papua New Guinean Kina', symbol: 'PGK', flag: '🇵🇬', decimals: 0 },
  { code: 'WST', nameAr: 'تالا ساموي', nameEn: 'Samoan Tala', symbol: 'WST', flag: '🇼🇸', decimals: 0 },
  { code: 'TOP', nameAr: 'بانغا تونغي', nameEn: 'Tongan Paʻanga', symbol: 'TOP', flag: '🇹🇴', decimals: 0 },
  { code: 'VUV', nameAr: 'فاتو فانواتو', nameEn: 'Vanuatu Vatu', symbol: 'VUV', flag: '🇻🇺', decimals: 0 },
  { code: 'SBD', nameAr: 'دولار جزر سليمان', nameEn: 'Solomon Islands Dollar', symbol: 'SBD', flag: '🇸🇧', decimals: 0 },
  { code: 'XPF', nameAr: 'فرنك بولينيزي', nameEn: 'CFP Franc', symbol: 'XPF', flag: '🇵🇫', decimals: 0 },
];

export const POPULAR_CURRENCY_CODES = ['USD', 'EUR', 'GBP', 'SAR', 'AED', 'QAR', 'KWD', 'EGP', 'TRY'];

/**
 * Fallback exchange rates relative to 1 QAR (approx. pegged 1 USD = 3.64 QAR).
 * Automatically overridden whenever the live ExchangeRate-API or Frankfurter responds.
 */
export const FALLBACK_RATES_FROM_QAR: Record<string, number> = {
  QAR: 1,
  SAR: 1.03,
  AED: 1.01,
  KWD: 0.084,
  BHD: 0.104,
  OMR: 0.106,
  USD: 0.2747,
  EUR: 0.254,
  GBP: 0.217,
  EGP: 13.45,
  JOD: 0.195,
  TRY: 9.45,
  MAD: 2.74,
  TND: 0.86,
  DZD: 36.8,
  IQD: 359.8,
  LBP: 24580,
  LYD: 1.33,
  SDG: 165,
  SYP: 3570,
  YER: 68.7,
  MRU: 10.9,
  SOS: 156.9,
  DJF: 48.8,
  KMF: 125,
  CHF: 0.244,
  CAD: 0.382,
  AUD: 0.421,
  NZD: 0.464,
  JPY: 42.1,
  CNY: 1.98,
  KRW: 382,
  INR: 23.1,
  PKR: 76.4,
  BDT: 32.8,
  LKR: 80.5,
  NPR: 36.9,
  MVR: 4.24,
  MYR: 1.21,
  SGD: 0.368,
  IDR: 4330,
  THB: 9.35,
  PHP: 15.9,
  VND: 6960,
  HKD: 2.14,
  TWD: 8.85,
  MOP: 2.2,
  BND: 0.368,
  KHR: 1110,
  LAK: 6010,
  MMK: 576,
  MNT: 938,
  BTN: 23.1,
  AFN: 18.8,
  IRR: 11540,
  ILS: 1.02,
  AZN: 0.467,
  GEL: 0.75,
  AMD: 106.5,
  KZT: 136.5,
  UZS: 3520,
  KGS: 23.8,
  TJS: 2.93,
  TMT: 0.96,
  SEK: 2.94,
  NOK: 3.01,
  DKK: 1.89,
  ISK: 37.9,
  PLN: 1.11,
  CZK: 6.42,
  HUF: 103.8,
  RON: 1.26,
  BGN: 0.497,
  RSD: 29.7,
  BAM: 0.497,
  ALL: 24.9,
  MKD: 15.6,
  MDL: 4.92,
  UAH: 11.4,
  BYN: 0.9,
  RUB: 26.8,
  GIP: 0.217,
  ZAR: 4.94,
  NGN: 455,
  KES: 35.5,
  TZS: 745,
  UGX: 1010,
  GHS: 4.42,
  ETB: 33.4,
  RWF: 372,
  MUR: 12.6,
  SCR: 3.74,
  XOF: 166.5,
  XAF: 166.5,
  ZMW: 7.42,
  BWP: 3.73,
  NAD: 4.94,
  AOA: 248,
  MZN: 17.5,
  MGA: 1265,
  MWK: 476,
  SZL: 4.94,
  LSL: 4.94,
  GMD: 19.6,
  GNF: 2370,
  LRD: 53,
  SLL: 6250,
  SLE: 6.25,
  CVE: 28,
  STN: 6.22,
  BIF: 795,
  CDF: 785,
  ERN: 4.12,
  SSP: 950,
  BRL: 1.59,
  MXN: 5.56,
  ARS: 274,
  CLP: 268,
  COP: 1205,
  PEN: 1.03,
  UYU: 11.5,
  PYG: 2135,
  BOB: 1.9,
  VES: 12.6,
  CRC: 141,
  PAB: 0.2747,
  GTQ: 2.12,
  HNL: 6.89,
  NIO: 10.1,
  DOP: 16.5,
  JMD: 43.2,
  TTD: 1.86,
  BSD: 0.2747,
  BBD: 0.549,
  BZD: 0.553,
  XCD: 0.742,
  HTG: 36.1,
  CUP: 6.59,
  AWG: 0.495,
  ANG: 0.495,
  BMD: 0.2747,
  KYD: 0.228,
  GYD: 57.5,
  SRD: 9.72,
  FJD: 0.62,
  PGK: 1.08,
  WST: 0.76,
  TOP: 0.65,
  VUV: 32.8,
  SBD: 2.31,
  XPF: 30.3,
};

const RATES_CACHE_KEY = 'adooma_booking_exchange_rates_v1';
const RATES_CACHE_TTL_MS = 1000 * 60 * 60 * 3; // 3 hours

export function getCurrencyInfo(code: string): CurrencyInfo {
  return (
    ISO_CURRENCIES.find((c) => c.code === code) ?? {
      code,
      nameAr: code,
      nameEn: code,
      symbol: code,
      flag: '🌐',
      decimals: 0,
    }
  );
}

/**
 * Fetches live exchange rates relative to QAR:
 * 1. ExchangeRate-API open endpoint (supports 160+ ISO 4217 currencies)
 * 2. Frankfurter API fallback
 * 3. Bundled local fallback table
 */
export async function fetchLiveExchangeRates(): Promise<Omit<ExchangeRateState, 'loading'>> {
  // Check local cache first for instant startup
  try {
    const cachedRaw = localStorage.getItem(RATES_CACHE_KEY);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw) as Omit<ExchangeRateState, 'loading'> & { ts: number };
      if (Date.now() - cached.ts < RATES_CACHE_TTL_MS && cached.rates?.QAR) {
        return {
          base: 'QAR',
          rates: { ...FALLBACK_RATES_FROM_QAR, ...cached.rates },
          source: cached.source,
          updatedAt: cached.updatedAt,
        };
      }
    }
  } catch {
    // ignore storage errors
  }

  // Primary: open.er-api.com (free, no key, all world currencies)
  try {
    const res = await fetch('https://open.er-api.com/v6/latest/QAR');
    if (res.ok) {
      const data = (await res.json()) as { result?: string; rates?: Record<string, number> };
      if (data.result === 'success' && data.rates && typeof data.rates.USD === 'number') {
        const merged = { ...FALLBACK_RATES_FROM_QAR, ...data.rates, QAR: 1 };
        const payload = {
          base: 'QAR' as const,
          rates: merged,
          source: 'exchangerate-api' as const,
          updatedAt: new Date().toISOString(),
        };
        try {
          localStorage.setItem(RATES_CACHE_KEY, JSON.stringify({ ...payload, ts: Date.now() }));
        } catch {
          // ignore
        }
        return payload;
      }
    }
  } catch {
    // Fall through to Frankfurter
  }

  // Secondary: Frankfurter API (free ECB rates, derives QAR via USD peg 3.64)
  try {
    const res = await fetch('https://api.frankfurter.app/latest?from=USD');
    if (res.ok) {
      const data = (await res.json()) as { rates?: Record<string, number> };
      if (data.rates) {
        const usdPerQar = 1 / 3.64;
        const derived: Record<string, number> = { ...FALLBACK_RATES_FROM_QAR, QAR: 1, USD: usdPerQar };
        for (const [k, v] of Object.entries(data.rates)) {
          if (typeof v === 'number') {
            derived[k] = v * usdPerQar;
          }
        }
        const payload = {
          base: 'QAR' as const,
          rates: derived,
          source: 'frankfurter' as const,
          updatedAt: new Date().toISOString(),
        };
        try {
          localStorage.setItem(RATES_CACHE_KEY, JSON.stringify({ ...payload, ts: Date.now() }));
        } catch {
          // ignore
        }
        return payload;
      }
    }
  } catch {
    // Fall through to bundled local fallback
  }

  return {
    base: 'QAR',
    rates: { ...FALLBACK_RATES_FROM_QAR },
    source: 'fallback',
    updatedAt: new Date().toISOString(),
  };
}

export function convertFromQar(amountQar: number, currencyCode: string, rates: Record<string, number>): number {
  if (currencyCode === 'QAR') return amountQar;
  const rate = rates[currencyCode] ?? FALLBACK_RATES_FROM_QAR[currencyCode] ?? 1;
  return amountQar * rate;
}

export function formatMoney(
  amountQar: number,
  currencyCode: string,
  rates: Record<string, number>,
  lang: Language
): string {
  const info = getCurrencyInfo(currencyCode);
  const converted = convertFromQar(amountQar, currencyCode, rates);
  const maximumFractionDigits = converted >= 100 ? 0 : info.decimals;
  const minimumFractionDigits = converted < 10 && info.decimals > 0 ? info.decimals : 0;

  try {
    const formattedNumber = new Intl.NumberFormat(lang === 'ar' ? 'ar-QA-u-nu-latn' : 'en-US', {
      minimumFractionDigits,
      maximumFractionDigits,
    }).format(converted);
    // Keep clean currency code for unambiguous reading across Gulf & world currencies
    return lang === 'ar' ? `${formattedNumber} ${currencyCode}` : `${currencyCode} ${formattedNumber}`;
  } catch {
    return `${converted.toFixed(maximumFractionDigits)} ${currencyCode}`;
  }
}
