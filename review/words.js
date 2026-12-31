"use strict";
/* English, Arabic, French, Spanish */
const WORDS1 = `news|News|الأخبار|Actualités|Noticias
make|Make|اصنع|Créer|Crear
work|In work|قيد العمل|En cours|En curso
review|Review|المراجعة|Validation|Revisión
done|Done|المنجزة|Terminés|Listas
updated|Updated {x}|حُدّثت {x}|Actualisé {x}|Actualizado {x}
refresh|Read the news|اقرأ الأخبار|Lire les actualités|Leer las noticias
reading|Reading the news|قراءة الأخبار|Lecture des actualités|Leyendo las noticias
nonews|No news has been read yet. It takes about a minute.|لم تُقرأ الأخبار بعد. تستغرق القراءة نحو دقيقة.|Aucune actualité lue. Il faut environ une minute.|Aún no se han leído noticias. Tarda un minuto.
search|Search|ابحث|Chercher|Buscar
all|All|الكل|Tout|Todo
two|2 sources or more|مصدران أو أكثر|2 sources ou plus|2 fuentes o más
own|A subject or a link|موضوع أو رابط|Un sujet ou un lien|Un tema o un enlace
ownT|Your own story|قصتك أنت|Votre propre sujet|Su propia historia
sources|{n} sources|{n} مصادر|{n} sources|{n} fuentes
official|official|رسمي|officiel|oficial
kind|What should it become?|ماذا تريد منها؟|Que doit-il devenir ?|¿En qué se convierte?
card|Card|بطاقة|Carte|Tarjeta
video|Video|فيديو|Vidéo|Vídeo
timeline|Timeline|خط زمني|Chronologie|Cronología
points|Key points|نقاط|Points clés|Puntos clave
quote|Quote|اقتباس|Citation|Cita
compare|Compare|مقارنة|Comparer|Comparar
info|Infographic|إنفوغراف|Infographie|Infografía
map|Map|خريطة|Carte géo|Mapa
still|Still|ثابت|Fixe|Fija
moving|Animated|متحرك|Animé|Animada
full|Full picture|صورة كاملة|Pleine image|Imagen completa
frame|Framed|بإطار|Encadrée|Enmarcada
colour|Theme|اللون|Thème|Tema
auto|By the story|حسب القصة|Selon le sujet|Según la historia
tnews|News|أخبار|Actualités|Noticias
tsports|Sports|رياضة|Sport|Deportes
teconomy|Economy|اقتصاد|Économie|Economía
tsociety|Society|مجتمع|Société|Sociedad
tculture|Culture|ثقافة|Culture|Cultura
tscience|Science|علوم|Sciences|Ciencia
noteT|A wish for this one (optional)|ملاحظة لهذا المنشور (اختياري)|Un souhait (facultatif)|Un deseo (opcional)
length|Length|المدة|Durée|Duración
secs|{n} s|{n} ث|{n} s|{n} s
send|Make it|اصنعه|Créer|Crear
about|about {x}|نحو {x}|environ {x}|unos {x}
ordered|Ordered. You can close the app; you will be told when it is ready.|طُلب. يمكنك إغلاق التطبيق، وسنخبرك حين يجهز.|Commandé. Vous pouvez fermer l’application ; vous serez averti quand c’est prêt.|Pedido. Puede cerrar la app; le avisaremos cuando esté listo.
queued|Waiting for its turn|بانتظار دوره|En attente|En espera
starting|Starting|جارٍ البدء|Démarrage|Iniciando
script|Writing|الكتابة|Rédaction|Escribiendo
material|Pictures|الصور|Images|Imágenes
draw|Drawing|الرسم|Dessin|Dibujando
publishing|Publishing|جارٍ النشر|Publication|Publicando
nowork|Nothing is being made. Choose something in News.|لا شيء قيد العمل. اختر من الأخبار.|Rien en cours. Choisissez dans Actualités.|Nada en curso. Elija en Noticias.
again|Try again|حاول مجددًا|Réessayer|Reintentar
drop|Delete|حذف|Supprimer|Eliminar
norev|Nothing waits for you.|لا شيء بانتظارك.|Rien à valider.|Nada por revisar.
nodone|What you approve appears here.|ما تعتمده يظهر هنا.|Ce que vous validez apparaît ici.|Lo que apruebe aparece aquí.
ok|Approved|معتمد|Validé|Aprobado
out|Published|منشور|Publié|Publicado
no|Rejected|مرفوض|Refusé|Rechazado
back|Sent back|أُعيد|Renvoyé|Devuelto
approve|Approve|اعتمد|Valider|Aprobar
approvepub|Approve and publish|اعتمد وانشر|Valider et publier|Aprobar y publicar
publish|Publish|انشر|Publier|Publicar
reject|Reject|ارفض|Refuser|Rechazar
sure|Press again to confirm|اضغط مجددًا للتأكيد|Appuyez encore pour confirmer|Pulse otra vez para confirmar
where|Where|أين|Où|Dónde
nopub|Publishing is not connected yet. Until then: approve, then share from here.|النشر غير مربوط بعد. حتى ذلك الحين: اعتمد، ثم شارك من هنا.|La publication n’est pas encore connectée. Validez, puis partagez d’ici.|La publicación aún no está conectada. Apruebe y comparta desde aquí.
change|Change something|عدّل شيئًا|Modifier|Cambiar algo
changeP|In your own words: a fact, a word, another photo|بكلماتك: معلومة، كلمة، صورة أخرى|Avec vos mots : un fait, un mot, une autre photo|Con sus palabras: un dato, una palabra, otra foto
changeB|Send|أرسل|Envoyer|Enviar
did|Changed: {x}|عُدّل: {x}|Modifié : {x}|Cambiado: {x}
text|Texts|النصوص|Textes|Textos
kicker|Label|التصنيف|Étiquette|Etiqueta
headline|Headline|العنوان|Titre|Titular
body|Text|النص|Texte|Texto
source|Source line|سطر المصدر|Ligne de source|Línea de fuente
caption|Caption|نص المنشور|Légende|Pie
tags|Hashtags|الوسوم|Mots-dièse|Hashtags
title|Title|العنوان|Titre|Título
redraw|Save and draw again|احفظ وأعد الرسم|Enregistrer et redessiner|Guardar y redibujar
look|Look|الشكل|Aspect|Aspecto
music|Music|الموسيقى|Musique|Música
nomusic|No music|بلا موسيقى|Sans musique|Sin música
moodm|Chosen by mood|بحسب المزاج|Selon l’ambiance|Según el ambiente
photos|Photos|الصور|Photos|Fotos
other|Another one|صورة أخرى|Une autre|Otra
otherP|What to look for, in English (optional)|ما الذي نبحث عنه، بالإنجليزية (اختياري)|Que chercher, en anglais (facultatif)|Qué buscar, en inglés (opcional)
web|From the web: whose it is has not been checked|من الإنترنت: لم يُتحقق من صاحبها|Du web : droits non vérifiés|De la web: derechos sin comprobar
free|Free to use, with credit|حرة الاستخدام مع ذكر المصدر|Libre, avec crédit|Libre, con crédito
facts|Facts and where they come from|المعلومات ومصادرها|Les faits et leurs sources|Datos y sus fuentes
unsure|Not certain|غير مؤكد|Incertain|Sin confirmar
sens|Sensitive|حساس|Sensible|Sensible
share|Share|شارك|Partager|Compartir
copycap|Copy the caption|انسخ نص المنشور|Copier la légende|Copiar el pie
copied|Copied|نُسخ|Copié|Copiado
posted|I posted it|نشرته|Je l’ai publié|Ya lo publiqué
openpost|Open the post|افتح المنشور|Ouvrir la publication|Abrir la publicación
cost|Cost {x}|الكلفة {x}|Coût {x}|Coste {x}
month|This month: {a} writing, {b} pictures|هذا الشهر: {a} كتابة، {b} صور|Ce mois : {a} rédaction, {b} images|Este mes: {a} escritura, {b} imágenes
install|Install TOS as its own app|ثبّت TOS تطبيقًا مستقلًا|Installer TOS comme application|Instalar TOS como aplicación
settings|Settings|الإعدادات|Réglages|Ajustes
google|Search Google Images too|ابحث في صور Google أيضًا|Chercher aussi dans Google Images|Buscar también en Google Imágenes
tell|A mail, when no phone has notifications on|رسالة بريد، إن لم تكن الإشعارات مفعّلة على هاتف|Un e-mail, si aucun téléphone n’a les notifications|Un correo, si ningún teléfono tiene avisos
tunes|Music in use|الموسيقى المستخدمة|Musiques utilisées|Música en uso
light|Light colours|ألوان فاتحة|Couleurs claires|Colores claros
lang|Language|اللغة|Langue|Idioma
setT|Connect this phone|اربط هذا الهاتف|Connecter ce téléphone|Conectar este teléfono
setD|Open Pulse once on this phone: TOS uses the same key. Or enter it here.|افتح Pulse مرة على هذا الهاتف: يستخدم TOS المفتاح نفسه. أو أدخله هنا.|Ouvrez Pulse une fois sur ce téléphone : TOS utilise la même clé. Ou entrez-la ici.|Abra Pulse una vez en este teléfono: TOS usa la misma clave. O escríbala aquí.
repo|Repository, as owner/name|المستودع بصيغة owner/name|Dépôt, sous la forme owner/name|Repositorio, como owner/name
key|GitHub key|مفتاح GitHub|Clé GitHub|Clave de GitHub
save|Save|احفظ|Enregistrer|Guardar
bad|GitHub refused this key, or it may not start the work.|رفض GitHub هذا المفتاح، أو لا يسمح ببدء العمل.|GitHub a refusé cette clé, ou elle ne peut pas lancer le travail.|GitHub rechazó la clave, o no puede iniciar el trabajo.
offline|No connection.|لا اتصال.|Pas de connexion.|Sin conexión.
load|Loading|جارٍ التحميل|Chargement|Cargando
mac|From the Mac|من الجهاز|Du Mac|Del Mac
sent|Sent|أُرسل|Envoyé|Enviado
made|made|صُنع|créé|creado
select|Select|اختر|Choisir|Elegir
cancel|Cancel|إلغاء|Annuler|Cancelar
pickn|Tap the ones you want|اضغط على ما تريد|Touchez ceux que vous voulez|Toque los que quiera
maken|Make {n}|اصنع {n}|En créer {n}|Crear {n}
manyT|Stories to make: {n}|قصص للإنتاج: {n}|Sujets à créer : {n}|Historias por crear: {n}
manyD|A choice below counts for all of them. Tap a story first to choose for it alone.|ما تختاره أدناه يسري على الجميع. اضغط على قصة أولًا لتختار لها وحدها.|Un choix ci-dessous vaut pour tous. Touchez d’abord un sujet pour ne régler que lui.|Lo que elija abajo vale para todas. Toque antes una historia para elegir solo para ella.
plan|Schedule|جدولة|Programmer|Programar
plann|Schedule {n}|جدولة {n}|En programmer {n}|Programar {n}
planok|Approve and schedule|اعتمد وجدول|Valider et programmer|Aprobar y programar
scheduled|Scheduled|المجدولة|Programmés|Programadas
goesout|Goes out {x}|يُنشر {x}|Publication {x}|Sale {x}
first|The first one|الأول|Le premier|La primera
now|Now|الآن|Maintenant|Ahora
after|After the others|بعد المجدولة|Après les autres|Tras las otras
attime|At a time|في وقت محدد|À une heure|A una hora
every|Time between posts|الوقت بين المنشورات|Temps entre les publications|Tiempo entre publicaciones
mins|{n} min|{n} د|{n} min|{n} min
hour1|1 h|ساعة|1 h|1 h
earlier|Earlier|قدّم|Plus tôt|Antes
retime|Change time|غيّر الوقت|Changer l’heure|Cambiar la hora
unplan|Unschedule|ألغِ الجدولة|Déprogrammer|Desprogramar
late|GitHub can be a few minutes late.|قد يتأخر GitHub بضع دقائق.|GitHub peut avoir quelques minutes de retard.|GitHub puede tardar unos minutos más.
clearn|Clear {n}|امسح {n}|Effacer {n}|Quitar {n}
everything|All|الكل|Tout|Todo
cleared|Cleared|مُسح|Effacé|Quitado
macno|This one is published from the Mac.|هذا يُنشر من جهاز Mac.|Celui-ci se publie depuis le Mac.|Esta se publica desde el Mac.
nonet|Choose Instagram or Facebook.|اختر Instagram أو Facebook.|Choisissez Instagram ou Facebook.|Elija Instagram o Facebook.
anew|Make and publish again|اصنعه وانشره من جديد|Refaire et republier|Rehacer y volver a publicar
anewD|For a post you deleted on Instagram or Facebook. It is drawn again and waits in Review.|لمنشور حذفته من Instagram أو Facebook. يُرسم من جديد وينتظر في المراجعة.|Pour une publication supprimée. Elle est redessinée et attend dans Validation.|Para una publicación borrada. Se dibuja de nuevo y espera en Revisión.
r_t|Reach|الانتشار|Portée|Alcance
r_views|Views|المشاهدات|Vues|Visitas
r_reach|People|الأشخاص|Personnes|Personas
r_likes|Likes|الإعجابات|J’aime|Me gusta
r_comments|Comments|التعليقات|Commentaires|Comentarios
r_shares|Shares|المشاركات|Partages|Compartidos
r_saved|Saves|الحفظ|Enregistrements|Guardados
r_gone|No longer on Instagram|لم يعد على Instagram|N’est plus sur Instagram|Ya no está en Instagram
bell|Notifications on this phone|إشعارات على هذا الهاتف|Notifications sur ce téléphone|Avisos en este teléfono
bellAsk|Be told on this phone the moment a post is ready, published or failed.|يصلك إشعار على هذا الهاتف فور جاهزية منشور أو نشره أو تعذره.|Soyez averti sur ce téléphone dès qu’une publication est prête, publiée ou en échec.|Reciba un aviso en este teléfono en cuanto una publicación esté lista, publicada o falle.
bellOn|Turn on|شغّل|Activer|Activar
bellLater|No|لا|Non|No
bellYes|Notifications are on|الإشعارات مفعّلة|Notifications activées|Avisos activados
bellNo|The phone did not allow notifications. Allow them for TOS in the phone’s settings.|لم يسمح الهاتف بالإشعارات. اسمح بها لتطبيق TOS في إعدادات الهاتف.|Le téléphone n’a pas autorisé les notifications. Autorisez-les pour TOS dans ses réglages.|El teléfono no permitió los avisos. Permítalos para TOS en sus ajustes.
saved|Saved|حُفظ|Enregistré|Guardado
limT|Limits|الحدود|Limites|Límites
limTos|Dollars a month|دولار في الشهر|Dollars par mois|Dólares al mes
limVid|Videos in seven days|فيديوهات في سبعة أيام|Vidéos en sept jours|Vídeos en siete días
limD|At a limit TOS asks you first, and goes on only if you say so.|عند بلوغ حد يسألك TOS أولًا، ولا يتابع إلا بموافقتك.|À une limite, TOS vous demande d’abord et ne continue qu’avec votre accord.|Al llegar a un límite, TOS le pregunta primero y solo sigue si usted lo acepta.
limOf|{a} of {b} this month|{a} من {b} هذا الشهر|{a} sur {b} ce mois-ci|{a} de {b} este mes
limMonth|This goes over your monthly limit: {a} of {b} is already spent.|هذا يتجاوز حدك الشهري: أُنفق {a} من {b}.|Ceci dépasse votre limite mensuelle : {a} sur {b} sont déjà dépensés.|Esto supera su límite mensual: ya se han gastado {a} de {b}.
limVideos|This goes over your limit of {b} videos in seven days; you have {a}.|هذا يتجاوز حد {b} فيديوهات في سبعة أيام، ولديك {a}.|Ceci dépasse votre limite de {b} vidéos en sept jours ; vous en avez {a}.|Esto supera su límite de {b} vídeos en siete días; tiene {a}.
limGo|Make it anyway?|هل تتابع رغم ذلك؟|Continuer quand même ?|¿Continuar de todos modos?
limAny|Make anyway|أنجزه رغم ذلك|Faire quand même|Hacer de todos modos
stale|Changed since|تغيّر منذ ذلك|Modifié depuis|Cambió desde entonces`;
const TT = Object.fromEntries(WORDS1.split("\n").map(l => { const [k, ...v] = l.split("|"); return [k, v]; })), LANGS = ["en", "ar", "fr", "es"];
