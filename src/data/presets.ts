import type { InspirationPreset } from '../types';

export const HERO_FORGE_IMAGE = '/src/assets/images/mineforge_hero_forge_1795771654456.jpg';

export const INSPIRATION_PRESETS: InspirationPreset[] = [
  {
    id: 'mechanical-wyvern',
    titleAr: 'التنين الميكانيكي الزمردي',
    titleEn: 'Mechanical Emerald Wyvern',
    titleFr: 'Vouivre Mécanique Émeraude',
    descAr: 'إضافة Bedrock تضيف كائن تنين ميكانيكي قابل للترويض مع سيف كريستالي ووصفة تصنيع.',
    descEn: 'Bedrock Add-on adding a tameable mechanical wyvern entity, crystal blade, and recipe.',
    descFr: 'Add-on Bedrock ajoutant une vouivre mécanique apprivoisable et une lame en cristal.',
    promptAr:
      'أضف تنيناً ميكانيكياً زمردياً في Bedrock يمكن ترويضه بكتل الزمرد، مع سيف كريستال الزمرد ووصفة تصنيع وسكربت Script API يمنح رؤية ليلية عند حمله.',
    promptEn:
      'Create a Bedrock Add-on adding a tameable mechanical emerald wyvern entity, an Emerald Crystal Blade item with crafting recipe, and a Script API listener granting Night Vision when held.',
    promptFr:
      'Créez un Add-on Bedrock avec une vouivre mécanique apprivoisable, une lame en cristal d’émeraude, une recette et un Script API donnant Vision Nocturne.',
    edition: 'bedrock',
    version: '26.66',
    outputType: 'addon',
    complexity: 'advanced',
    imageUrl: '/src/assets/images/preset_dragon_addon_1795771654509.jpg',
  },
  {
    id: 'golden-valley-shaders',
    titleAr: 'شيدر الوادي الذهبي لـ Iris',
    titleEn: 'Golden Valley Iris Shader',
    titleFr: 'Shader Vallée Dorée Iris',
    descAr: 'حزمة GLSL خفيفة لأشعة الشمس الذهبية وانعكاسات المياه المتوافقة مع Iris وOptiFine.',
    descEn: 'Lightweight GLSL shader pack with golden sunbeams and clear water reflections for Iris/OptiFine.',
    descFr: 'Pack de shaders GLSL léger avec rayons dorés et reflets d’eau pour Iris/OptiFine.',
    promptAr:
      'أنشئ حزمة شيدر GLSL متوافقة مع Iris وOptiFine لنسخة Java تضيف إضاءة دافئة عند الشروق، تموجات وانعكاسات ماء صافية، وضباباً جوياً خفيفاً بأداء عالٍ.',
    promptEn:
      'Build an Iris/OptiFine GLSL shader pack for Java Edition featuring warm golden-hour sunlight, gentle water waves with sky reflection, and subtle atmospheric fog.',
    promptFr:
      'Créez un shader GLSL compatible Iris/OptiFine avec lumière dorée, vagues d’eau et brume atmosphérique performante.',
    edition: 'java',
    version: '26.3',
    outputType: 'shader',
    complexity: 'standard',
    imageUrl: '/src/assets/images/preset_shader_pack_1795771655389.jpg',
  },
  {
    id: 'vein-miner-datapack',
    titleAr: 'حزمة التعدين الذكي والأدوات المغناطيسية',
    titleEn: 'Magnetic Mining Data Pack',
    titleFr: 'Data Pack Minage Magnétique',
    descAr: 'Data Pack لنسخة Java يجذب الخامات تلقائياً للاعب مع إنجازات مخصصة بدون محمّل مودات.',
    descEn: 'Zero-loader Java Data Pack with magnetic ore pickup, custom recipe, and advancements.',
    descFr: 'Data Pack Java sans chargeur avec attraction des minerais et progrès personnalisés.',
    promptAr:
      'أضف حزمة بيانات Java Data Pack تجعل خامات الحديد والذهب والماس تنجذب تلقائياً نحو اللاعب ضمن نطاق 6 كتل عند حمل فأس مسحور مع إنجاز مخصص.',
    promptEn:
      'Create a Java Data Pack that magnetically pulls mined ore drops within 6 blocks toward players holding an enchanted pickaxe, plus a custom advancement.',
    promptFr:
      'Créez un Data Pack Java qui attire les minerais dans un rayon de 6 blocs vers le joueur tenant une pioche enchantée.',
    edition: 'java',
    version: '26.3',
    outputType: 'datapack',
    complexity: 'standard',
  },
  {
    id: 'emerald-totem-fabric',
    titleAr: 'مود توتم النجاة السريع (Fabric)',
    titleEn: 'Swift Totem Fabric Mod',
    titleFr: 'Mod Fabric Totem Rapide',
    descAr: 'مشروع Fabric Gradle متكامل يضيف أداة تنقل آني قصيرة المدى مع فترة تهدئة.',
    descEn: 'Complete Fabric Gradle project adding a short-range blink totem item with cooldown.',
    descFr: 'Projet Fabric Gradle complet ajoutant un totem de téléportation courte portée.',
    promptAr:
      'أنشئ مود Fabric لنسخة Java يضيف عنصر توتم الوميض الذي ينقل اللاعب للأمام 8 كتل عند النقر الأيمن مع فترة تهدئة 4 ثوانٍ وترجمة عربية وإنجليزية.',
    promptEn:
      'Build a Fabric Java mod adding a Blink Totem item that teleports the player 8 blocks forward on right-click with a 4-second cooldown and English/Arabic translations.',
    promptFr:
      'Créez un mod Fabric Java ajoutant un Totem de Saut téléportant le joueur de 8 blocs avec délai de récupération.',
    edition: 'java',
    version: '26.3',
    outputType: 'mod',
    loader: 'fabric',
    complexity: 'standard',
  },
];
